async function processImage() {
    const imageInput = document.getElementById('imageInput');
    const statusDiv = document.getElementById('ocrStatus');
    const progressSpan = document.getElementById('progress');
    const textArea = document.getElementById('inputText');

    if (imageInput.files.length === 0) {
        alert("يرجى اختيار صورة أولاً");
        return;
    }

    statusDiv.style.display = 'block';
    progressSpan.innerText = '0%';

    const image = imageInput.files[0];

    try {
        // استخدام مكتبة Tesseract للتعرف على النص العربي
        const result = await Tesseract.recognize(
            image,
            'ara', // اللغة العربية
            {
                logger: m => {
                    if (m.status === 'recognizing text') {
                        progressSpan.innerText = Math.round(m.progress * 100) + '%';
                    }
                }
            }
        );

        // وضع النص المستخرج في صندوق النص
        textArea.value = result.data.text;
        
        // تحديث العدادات
        document.getElementById('charCount').innerText = result.data.text.length;
        document.getElementById('wordCount').innerText = result.data.text.trim().split(/\s+/).length;

        statusDiv.style.display = 'none';
        alert("✅ تم استخراج النص بنجاح! اضغط على 'تلوين النص' الآن.");
        
        // تلوين النص تلقائياً بعد استخراجه
        colorizeText();

    } catch (error) {
        console.error(error);
        alert("حدث خطأ أثناء معالجة الصورة. تأكد من جودة الصورة ووضوح التشكيل.");
        statusDiv.style.display = 'none';
    }
}