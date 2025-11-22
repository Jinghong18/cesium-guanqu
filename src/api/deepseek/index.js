/**
 * 使用 fetch 向 deepseek 模型发起请求，支持浏览器端的流式响应处理
 * @param {Object} params 请求体（如 prompt, model, stream: true）
 * @param {Function} onMessage 每次接收到文本时调用的回调
 */
export async function callDeepSeekR1(params, onMessage) {
  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(params)
    });

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('无法读取响应流（response.body 不存在）');
    }

    const decoder = new TextDecoder('utf-8');
    let done = false;

    while (!done) {
      const result = await reader.read();
      done = result.done;

      if (result.value) {
        const chunk = decoder.decode(result.value, { stream: true });

        const lines = chunk
          .split('\n')
          .map(line => line.trim())
          .filter(line => line);

        for (const line of lines) {
          try {
            const json = JSON.parse(line);
            if (json.response && onMessage) {
              onMessage(json.response);
            }
          } catch (e) {
            console.warn('JSON 解析失败：', line);
          }
        }
      }
    }
  } catch (err) {
    console.error('请求失败：', err);
    throw err;
  }
}
