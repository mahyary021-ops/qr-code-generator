let qrCodeInstance = null;

function generateQR() {
  const text = document.getElementById('text-input').value.trim();
  const qrContainer = document.getElementById('qrcode');
  const downloadBtn = document.getElementById('download-btn');

  if (!text) {
    alert('Please enter some text or a URL.');
    return;
  }

  qrContainer.innerHTML = '';

  qrCodeInstance = new QRCode(qrContainer, {
    text: text,
    width: 200,
    height: 200,
    colorDark: '#1e293b',
    colorLight: '#ffffff'
  });

  downloadBtn.style.display = 'inline-block';
}

function downloadQR() {
  const img = document.querySelector('#qrcode img');
  if (!img) return;

  const link = document.createElement('a');
  link.href = img.src;
  link.download = 'qrcode.png';
  link.click();
}
