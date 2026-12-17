
const courses = [];

function renderCourses() {
  const container = document.querySelector('.courses');

  if (!container) return;

  if (courses.length === 0) {
    container.innerHTML = `
      <div class="course">
        <h3>لا توجد دورات حالياً</h3>
        <p>ستظهر الدورات التعليمية هنا قريباً.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = courses.map(course => `
    <article class="course">
      <h3>${escapeHTML(course.title)}</h3>
      <p>${escapeHTML(course.description || '')}</p>
      <button onclick="openCourse('${course.id}')">
        دخول الدورة
      </button>
    </article>
  `).join('');
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function openCourse(id) {
  alert('سيتم فتح الدورة بعد ربط قاعدة البيانات.');
}

document.addEventListener('DOMContentLoaded', renderCourses);
