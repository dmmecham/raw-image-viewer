let selectedFile = null;
let bitDepth = "24RGB";
let width = 0;
let height = 0;

const bytesForBitDepth = {
  "1B": 1,
  "8G": 1,
  "24RGB": 3,
};

const fileInput = document.getElementById('fileInput');
const bitDepthInput = document.getElementById('bitDepth');
const heightInput = document.getElementById('height');
const widthInput = document.getElementById('width');
const viewButton = document.getElementById('viewButton');

fileInput.addEventListener('change', (event) => {
  selectedFile = event.target.files[0];
  updateViewButton();
});
bitDepthInput.addEventListener('input', (event) => {
  bitDepth = event.target.value;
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
  console.log({ bitDepth, height, width, selectedFile });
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
    const numBytes = height * width * bytesForBitDepth[bitDepth];
    if (bytes.length === numBytes) {
      switch (bitDepth) {
        case "1G":
          renderBinary(bytes, width, height);
          break;
        case "1G":
          renderGrayscale(bytes, width, height);
          break;
        case "24RGB":
          renderRGB(bytes, width, height);
          break;
        default:
          alert("unknown bit depth");
          break;
      }
    } else {
      alert('Image dimensions and bit depth do not match file size');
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
  console.log("gray")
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

function renderBinary(data, width, height) {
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
    const pixel = data[dataIndex] > 0 ? 255 : 0;
    pixels[pixelIndex++] = pixel; // R
    pixels[pixelIndex++] = pixel; // G
    pixels[pixelIndex++] = pixel; // B
    pixels[pixelIndex++] = 255; // A (fully opaque)
  }

  ctx.putImageData(imageData, 0, 0);
}
