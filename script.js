document.getElementById("address").addEventListener("click", function() {
    // 住所のテキストを取得
    var addressText = this.innerText;
    
    // 一時的なテキストエリアを作成して住所をコピー
    var tempTextArea = document.createElement("textarea");
    tempTextArea.value = addressText;
    document.body.appendChild(tempTextArea);
    tempTextArea.select();
    document.execCommand("copy");
    document.body.removeChild(tempTextArea);
    
    // コピーが完了した通知を表示
    var notification = document.getElementById("copy-notification");
    notification.style.display = "inline";
    
    // 数秒後に通知を非表示にする
    setTimeout(function() {
        notification.style.display = "none";
    }, 2000);
});