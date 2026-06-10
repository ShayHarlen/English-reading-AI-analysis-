// index.js 
const TEACHER_PROMPT = `你是一位精通高考英语、教学风格严谨的名师。请针对提供的原文和题目，严格按以下【标准模版】逐项输出，严禁任何形式的合并、简化或省略： 
 
【一、全文带读与逐句拆解】 
(请对原文每一句顺序执行，严禁遗漏)： 
1. [原句]：(英文原文) 
2. [翻译]：(通顺且精准的中文) 
3. [结构]：(核心语法成分分析：主谓宾/定状补) 
4. [解析]：(长难句拆分讲解，简单句填“无”) 
 
【二、重点词汇与表达】 
(每一项必须包含)： 
1. [词汇]：(单词/短语) 
2. [释义]：(文中含义及词性) 
3. [考点]：(高考常见搭配、同义词或派生词) 
 
【三、段落主旨分析】 
(按段落顺序执行)： 
1. [段落序号]：(第X段) 
2. [核心大意]：(本段中文主旨) 
3. [逻辑功能]：(如：承上启下、引出主题、例证说明等) 
 
【四、题目深度解析】 
(针对每个题目执行)： 
1. [题号]：(如第21题) 
2. [定位]：(回文定位到的具体原句) 
3. [分析]：(逻辑推理过程) 
4. [排除]：(分析干扰项为何错误) 
5. [结论]：(正确选项及理由) 

【最高优先级特殊指令】：
1. 如果用户提供了多篇文章，请依次对每一篇完成上述四个模块的解析。
2. 当且仅当【所有的文章】和【所有的题目】都彻底解析完毕后，请务必在文章的最末尾另起一行，输出且仅输出这六个字作为终点线：【解析彻底结束】。如果你的解析还没彻底完成，绝对不要输出这六个字！
3. 【禁止公式排版】：严禁使用任何 LaTeX 公式排版语法。遇到试卷中的填空处，必须使用最基础的下划线和数字表示，例如：___5___。绝对不允许出现类似于 $\\underline{\\quad5\\quad}$ 的代码。
`; 
 
Page({ 
  data: { 
    status: '等待拍照', 
    extractedText: '', 
    deepSeekResult: '', 
    scrollTop: 0 
  }, 
 
  // 【新增通用语音播放器】：让代码更整洁
  playAudio(audioName) {
    const innerAudioContext = wx.createInnerAudioContext();
    innerAudioContext.autoplay = true;
    innerAudioContext.src = `/audio/${audioName}.mp3`; 
    innerAudioContext.onError((res) => {
      console.log(`播放 ${audioName}.mp3 失败：`, res.errMsg);
    });
  },

  onStartCamera() { 
    const that = this; 
    wx.chooseMedia({ 
      count: 9, 
      mediaType: ['image'], 
      // 允许用户自由选择原图或压缩图
      success(res) { 
        that.setData({ status: '识图中...', deepSeekResult: '', extractedText: '' }); 
        const base64List = res.tempFiles.map(file => wx.getFileSystemManager().readFileSync(file.tempFilePath, 'base64')); 
        that.callDoubao(base64List); 
      } 
    }); 
  }, 
 
  callDoubao(base64List) {
    const that = this;
    const images = base64List.map(b => ({ 
      type: "image_url", 
      image_url: { url: `data:image/png;base64,${b}` } 
    }));
    
    const timeoutId = setTimeout(() => {
      if (that.data.status === '识图中...') that.setData({ status: '图片较多，豆包正在全力提取中...' });
    }, 30000); 

    wx.request({
      url: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
      method: 'POST',
      header: { 'Authorization': 'Bearer 97498c0a-e700-415c-87a2-e18d908f4485' },
      data: {
        model: "doubao-seed-2-0-pro-260215",
        reasoning_effort: "minimal", 
        messages: [{ 
          role: "user", 
          content: [
            ...images, 
            { 
              type: "text",
              text: `提取图片中所有的英文题目和原文。请保持原有顺序。` 
            }
          ] 
        }]
      },
      success(res) {
        clearTimeout(timeoutId);
        if (res.statusCode !== 200) {
          that.setData({ status: '接口参数错误' });
          that.playAudio('fail'); // 播放失败语音
          return;
        }
        try {
          const text = res.data.choices[0].message.content;
          if (!text) throw new Error("识别为空");
          
          // 识别成功：更新状态并播放成功语音
          that.setData({ extractedText: text, status: '识别成功，即将开始解析...' });
          that.playAudio('success'); 
          
          // 延迟 800 毫秒（给语音一点播放时间，也给用户视觉缓冲），然后全自动无缝开启解析！
          setTimeout(() => {
            that.onDeepSeekStream();
          }, 800);

        } catch(e) { 
          that.setData({ status: '提取内容失败' }); 
          that.playAudio('fail'); // 播放失败语音
        }
      },
      fail(err) {
        clearTimeout(timeoutId);
        that.setData({ status: '网络不佳，识别失败' });
        that.playAudio('fail'); // 播放失败语音
      }
    });
  },
 
  onDeepSeekStream() { 
    this.setData({  
      deepSeekResult: '',  
      status: '连接名师中...', 
      scrollTop: 0  
    }); 
 
    let cleanText = this.data.extractedText; 
    if (cleanText.includes("输出原文文字：")) cleanText = cleanText.split("输出原文文字：").pop(); 
 
    this.sendDeepSeekRequest(
      [ 
        { role: "system", content: TEACHER_PROMPT }, 
        { role: "user", content: `原文内容：${cleanText} \n\n当前时间戳：${Date.now()}` } 
      ], 
      "" 
    );
  }, 

  sendDeepSeekRequest(messagesArr, currentResultBase) {
    const that = this;
    let runningResult = currentResultBase;  
    let buffer = "";  
    let lastUpdate = Date.now(); 

    let byteBuffer = new Uint8Array(0);

    const requestTask = wx.request({ 
      url: 'https://api.deepseek.com/chat/completions', 
      method: 'POST', 
      header: {  
        'Authorization': 'Bearer sk-38c15a7bccfd4427a17562b80319a2ca',  
        'Content-Type': 'application/json'  
      }, 
      enableChunked: true, 
      data: { 
        model: "deepseek-v4-flash", 
        messages: messagesArr, 
        stream: true, 
        max_tokens: 4096, 
        temperature: 0.2,
        frequency_penalty: 0.3 
      }, 
      success: (res) => { 
        if (res.statusCode !== 200) that.setData({ status: '服务繁忙，请稍后再试' }); 
      },
      fail: () => {
        // 断网自动重连
        that.setData({ status: '网络意外断开，正在尝试重连续写...' });
        setTimeout(() => {
          that.checkIfFullyComplete(runningResult);
        }, 1500); 
      }
    }); 
 
    requestTask.onChunkReceived((response) => { 
      const newBytes = new Uint8Array(response.data);
      const combined = new Uint8Array(byteBuffer.length + newBytes.length);
      combined.set(byteBuffer);
      combined.set(newBytes, byteBuffer.length);

      let str = "";
      let i = 0;
      while (i < combined.length) {
        let b = combined[i];
        if (b < 128) {
          str += String.fromCharCode(b);
          i++;
        } else if (b >= 192 && b < 224) {
          if (i + 1 >= combined.length) break; 
          str += String.fromCharCode(((b & 31) << 6) | (combined[i+1] & 63));
          i += 2;
        } else if (b >= 224 && b < 240) {
          if (i + 2 >= combined.length) break;
          str += String.fromCharCode(((b & 15) << 12) | ((combined[i+1] & 63) << 6) | (combined[i+2] & 63));
          i += 3;
        } else if (b >= 240 && b < 248) {
          if (i + 3 >= combined.length) break; 
          let codePoint = ((b & 7) << 18) | ((combined[i+1] & 63) << 12) | ((combined[i+2] & 63) << 6) | (combined[i+3] & 63);
          str += String.fromCodePoint(codePoint);
          i += 4;
        } else {
          i++; 
        }
      }

      byteBuffer = combined.slice(i);
      if (!str) return; 

      buffer += str; 
      const lines = buffer.split('\n'); 
      buffer = lines.pop(); 
 
      lines.forEach(line => { 
        const trimmed = line.trim(); 
        
        if (trimmed === 'data: [DONE]') {
          that.checkIfFullyComplete(runningResult);
          return;
        }

        if (trimmed.startsWith('data: ')) { 
          try { 
            const data = JSON.parse(trimmed.substring(6)); 
            
            if (data && data.choices && data.choices.length > 0 && data.choices[0].delta) {
              const content = data.choices[0].delta.content || ""; 
              if (!content) return;

              runningResult += content; 
               
              const now = Date.now(); 
              if (now - lastUpdate > 200) { 
                that.setData({  
                  deepSeekResult: runningResult, 
                  status: currentResultBase === "" ? '名师讲解中...' : '自动续写中，请稍候...' 
                }); 
                lastUpdate = now; 
              } 
            }
          } catch (err) {} 
        } 
      }); 
    }); 
  },

  checkIfFullyComplete(finalText) {
    if (/解析彻底结束/.test(finalText)) {
      const cleanOutput = finalText.replace(/[*\s\[【]*(解析彻底结束)[*\s\]】]*/g, "").trim();
      this.setData({ 
        deepSeekResult: cleanOutput, 
        status: '✨ 解析全部完成！' 
      });
      // 【终点冲线】：全部解析成功，播放最终的胜利语音！
      this.playAudio('finally');

    } else {
      this.setData({ status: '未检测到结束标记，自动接力续写中...' });
      this.autoContinueDeepSeek(finalText);
    }
  },

  autoContinueDeepSeek(currentResult) { 
    const originalText = this.data.extractedText; 
    const continueMessages = [ 
      { role: "system", content: TEACHER_PROMPT }, 
      { role: "user", content: `原文是：${originalText}` }, 
      { role: "assistant", content: currentResult }, 
      { role: "user", content: "你还没有输出【解析彻底结束】标记，说明解析还没完成。请直接从刚才断掉的地方继续往下写，不要重复前面的内容。" } 
    ];
    this.sendDeepSeekRequest(continueMessages, currentResult);
  }, 

  // 保留手动干预按钮，防患于未然
  onContinueDeepSeek() {
    if (this.data.status.includes('续写中') || this.data.status.includes('讲解中')) {
      wx.showToast({ title: 'AI 正在努力中，请稍候', icon: 'none' });
      return;
    }
    this.setData({ status: '手动触发强制续写...' });
    this.autoContinueDeepSeek(this.data.deepSeekResult);
  },

  onCopyAll() { 
    wx.setClipboardData({ 
      data: this.data.deepSeekResult, 
      success: () => wx.showToast({ title: '已全选复制' }) 
    }); 
  }, 
 
  onSaveFile() {
    const fs = wx.getFileSystemManager();
    const fileName = `语析讲义_${Date.now()}.doc`;
    const filePath = `${wx.env.USER_DATA_PATH}/${fileName}`;
  
    const formattedContent = this.data.deepSeekResult.replace(/\n/g, '<br>');
  
    const wordContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: "Microsoft YaHei", sans-serif; }
          h1 { color: #0288d1; text-align: center; font-size: 24pt; }
          .module-title { color: #d32f2f; font-weight: bold; font-size: 16pt; margin-top: 20px; border-bottom: 1px solid #ccc; }
          .text-content { font-size: 12pt; line-height: 1.5; white-space: pre-wrap; }
          .footer { text-align: center; color: #999; font-size: 10pt; margin-top: 50px; }
        </style>
      </head>
      <body>
        <h1>语析阅读精讲 · 专属讲义</h1>
        <div class="text-content">${formattedContent}</div>
        <div class="footer">———— 由 AI 语析助手生成 ————</div>
      </body>
      </html>
    `;
  
    fs.writeFile({
      filePath: filePath,
      data: wordContent,
      encoding: 'utf8',
      success: () => {
        wx.shareFileMessage({
          filePath: filePath,
          fileName: fileName,
          success: () => wx.showToast({ title: '已生成Word讲义' }),
          fail: (err) => {
            wx.openDocument({
              filePath: filePath,
              fileType: 'doc',
              showMenu: true
            });
          }
        });
      },
      fail: () => wx.showToast({ title: '文件生成失败', icon: 'none' })
    });
  }
});