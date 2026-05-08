// 获取页面上的元素
const colorPicker = document.getElementById('colorPicker');
const hexValue = document.getElementById('hexValue');
const applyBtn = document.getElementById('applyBtn');

// 当用户拖动色盘时，实时显示当前的色值
colorPicker.addEventListener('input', (event) => {
  const selectedColor = event.target.value;
  hexValue.textContent = selectedColor;
});

// 点击“应用到当前网页”按钮，改变背景色
applyBtn.addEventListener('click', () => {
  const selectedColor = colorPicker.value;
  
  // 获取当前活动标签页
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    // 向那个页面注入脚本，改变背景色
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: (color) => {
        document.body.style.backgroundColor = color;
      },
      args: [selectedColor]
    });
  });
});