let selectedFile = null;
let width = 0;
let height = 0;

const fileInput = document.getElementById('fileInput');
const heightInput = document.getElementById('height');
const widthInput = document.getElementById('width');
const viewButton = document.getElementById('viewButton');

fileInput.addEventListener('change', (event) => {
  selectedFile = event.target.files[0];
  updateViewButton();
});
heightInput.addEventListener('input', (event) => {
  height = parseInt(event.target.value);
  updateViewButton();
});
widthInput.addEventListener('change', (event) => {
  width = parseInt(event.target.value);
  updateViewButton();
});
viewButton.addEventListener('click', loadFile);

function updateViewButton() {
  console.log({ height, width, selectedFile });
  viewButton.disabled = !(width > 0 && height > 0 && selectedFile);
}

function loadFile() {
  if (!width || !height) {
    alert('Please provide width and height.');
    return;
  }

  const reader = new FileReader();

  reader.onload = function (e) {
    const buffer = e.target.result;
    const bytes = new Uint8Array(buffer);
    const numBytes = height * width;
    if (bytes.length === numBytes) {
      renderGrayscale(bytes, width, height);
    } else if (bytes.length === numBytes * 3) {
      renderRGB(bytes, width, height);
    } else {
      alert('Image dimensions and bit depth do not match');
    }
  };

  reader.readAsArrayBuffer(selectedFile);
}

function renderRGB(data, width, height) {
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  canvas.width = width;
  canvas.height = height;

  const imageData = ctx.createImageData(width, height);
  const pixels = imageData.data;

  let dataIndex = 0;
  let pixelIndex = 0;

  while (dataIndex < data.length && pixelIndex < pixels.length) {
    pixels[pixelIndex++] = data[dataIndex++]; // R
    pixels[pixelIndex++] = data[dataIndex++]; // G
    pixels[pixelIndex++] = data[dataIndex++]; // B
    pixels[pixelIndex++] = 255; // A (fully opaque)
  }

  ctx.putImageData(imageData, 0, 0);
}

function renderGrayscale(data, width, height) {
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  canvas.width = width;
  canvas.height = height;

  const imageData = ctx.createImageData(width, height);
  const pixels = imageData.data;

  for (
    let dataIndex = 0, pixelIndex = 0;
    dataIndex < data.length && pixelIndex < pixels.length;
    dataIndex++
  ) {
    pixels[pixelIndex++] = data[dataIndex]; // R
    pixels[pixelIndex++] = data[dataIndex]; // G
    pixels[pixelIndex++] = data[dataIndex]; // B
    pixels[pixelIndex++] = 255; // A (fully opaque)
  }

  ctx.putImageData(imageData, 0, 0);
}
