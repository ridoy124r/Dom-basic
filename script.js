 // 🔹 Tab Switching
    function showTab(tabId) {
      document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
      document.getElementById(tabId).classList.add('active');
    }

    // 1️⃣ Dark Mode Toggle
    const toggleThemeBtn = document.getElementById('toggleTheme');
    toggleThemeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
    });

    // 2️⃣ Greeting Generator
    const nameInput = document.getElementById('nameInput');
    const greetingText = document.getElementById('greetingText');
    nameInput.addEventListener('input', () => {
      const name = nameInput.value.trim();
      greetingText.textContent = name ? `Hello, ${name}!` : 'Hello!';
    });

    // 3️⃣ Image Gallery
    const galleryImgs = [
      "https://picsum.photos/id/1015/300/200",
      "https://picsum.photos/id/1016/300/200",
      "https://picsum.photos/id/1018/300/200",
      "https://picsum.photos/id/1020/300/200"
    ];
    let imgIndex = 0;
    const galleryImg = document.getElementById('galleryImg');
    document.getElementById('prevImg').addEventListener('click', () => {
      imgIndex = (imgIndex - 1 + galleryImgs.length) % galleryImgs.length;
      galleryImg.src = galleryImgs[imgIndex];
    });
    document.getElementById('nextImg').addEventListener('click', () => {
      imgIndex = (imgIndex + 1) % galleryImgs.length;
      galleryImg.src = galleryImgs[imgIndex];
    });

    // 4️⃣ Form Validation
    const emailForm = document.getElementById('emailForm');
    const emailInput = document.getElementById('emailInput');
    const errorMsg = document.getElementById('errorMsg');
    emailForm.addEventListener('submit', e => {
      e.preventDefault();
      if (emailInput.value.trim() === '') {
        errorMsg.style.display = 'block';
      } else {
        errorMsg.style.display = 'none';
        alert(`Form submitted! Email: ${emailInput.value}`);
      }
    });

    // 5️⃣ Character Counter
    const tweetBox = document.getElementById('tweetBox');
    const charCount = document.getElementById('charCount');
    const maxLen = 240;
    tweetBox.addEventListener('input', () => {
      const remaining = maxLen - tweetBox.value.length;
      charCount.textContent = `${remaining} characters remaining`;
      if (remaining < 0) {
        charCount.classList.add('limit');
      } else {
        charCount.classList.remove('limit');
      }
    });