document.getElementById('fileInput').addEventListener('change', handleFile);

function handleFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const width = parseInt(document.getElementById('width').value);
  const height = parseInt(document.getElementById('height').value);
  console.log('hi');
  if (!width || !height) {
    alert('Please provide width and height.');
    return;
  }

  const reader = new FileReader();

  reader.onload = function (e) {
    const buffer = e.target.result;
    const bytes = new Uint8Array(buffer);

    renderRGB(bytes, width, height);
  };

  reader.readAsArrayBuffer(file);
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
