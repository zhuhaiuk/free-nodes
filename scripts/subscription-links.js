for (const row of document.querySelectorAll(".subscription")) {
  const link = row.querySelector("a");
  const button = row.querySelector("button");
  const status = row.querySelector('[role="status"]');
  let timer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(link.href);
      status.textContent = "已复制订阅链接";
    } catch {
      window.getSelection().selectAllChildren(link);
      status.textContent = "请手动复制选中的链接";
    }
    timer = setTimeout(() => { status.textContent = ""; }, 3500);
  });
}
