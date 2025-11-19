function meowOnClickCatPic() {
  for (let i = 0; i < 10; i++) {
    createFallingImage();
  }
}

function createFallingImage() {
  const imageContainer = document.getElementById("imageContainer");
  const footer = document.getElementById("footer");

  const footerHeight = footer.offsetHeight; // フッターの高さを取得
  const img = document.createElement("img");
  img.src =
    "https://tokidokiame.com/galleryhouse/wp-content/uploads/2024/05/te1-188x300.gif"; // 降らせたい画像のURL
  img.classList.add("falling-image");

  const startX = Math.random() * window.innerWidth; // ランダムな横位置
  const endY = window.innerHeight - footerHeight; // フッターの下まで落とす

  img.style.left = `${startX}px`;
  img.style.top = `0px`;

  imageContainer.appendChild(img);

  // 一定時間後に画像が落ちる
  setTimeout(() => {
    img.style.transform = `translateY(${endY}px)`;
    img.style.opacity = "0.8"; // 少し透明度をつけて見えやすく
  }, 100);

  // 落ち終わったら画像を削除
  setTimeout(() => {
    imageContainer.removeChild(img);
  }, 5000); // 落ちる時間とフェードアウトの時間に合わせて削除
}
