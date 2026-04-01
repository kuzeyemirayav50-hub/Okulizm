const teachers = [
  { username: 'ogretmen1', password: 'sifre123' },
];
const MASTER_TEACHER_CODE = 'ke46gma57uz9kon6';
const state = {
  classes: [],
  tasks: [],
  students: [],
  currentTeacher: null,
  currentStudent: null,
  view: 'teacher',
};
const loginScreen = document.getElementById('login-screen');
const teacherDashboard = document.getElementById('teacher-dashboard');
const studentDashboard = document.getElementById('student-dashboard');
const teacherTab = document.getElementById('teacher-tab');
const studentTab = document.getElementById('student-tab');
const loginUsername = document.getElementById('login-username');
const loginPassword = document.getElementById('login-password');
const loginButton = document.getElementById('login-button');
const loginMessage = document.getElementById('login-message');
const logoutButton = document.getElementById('logout-button');
const studentLogoutButton = document.getElementById('student-logout-button');
const signupUsernameInput = document.getElementById('signup-username');
const signupPasswordInput = document.getElementById('signup-password');
const signupMasterKeyInput = document.getElementById('signup-master-key');
const signupButton = document.getElementById('signup-button');
const signupMessage = document.getElementById('signup-message');
const teacherSignupSection = document.getElementById('teacher-signup-section');
const studentSignupSection = document.getElementById('student-signup-section');
const studentSignupNameInput = document.getElementById('student-signup-name');
const studentSignupUsernameInput = document.getElementById('student-signup-username');
const studentSignupPasswordInput = document.getElementById('student-signup-password');
const studentSignupClassSelect = document.getElementById('student-signup-class');
const studentSignupButton = document.getElementById('student-signup-button');
const studentSignupMessage = document.getElementById('student-signup-message');
const classNameInput = document.getElementById('class-name');
const addClassButton = document.getElementById('add-class-button');
const taskTitleInput = document.getElementById('task-title');
const taskDescInput = document.getElementById('task-desc');
const taskClassSelect = document.getElementById('task-class');
const addTaskButton = document.getElementById('add-task-button');
const studentNameInput = document.getElementById('student-name');
const studentClassSelect = document.getElementById('student-class');
const addStudentButton = document.getElementById('add-student-button');
const classList = document.getElementById('class-list');
const taskList = document.getElementById('task-list');
const studentList = document.getElementById('student-list');
const studentNameDisplay = document.getElementById('student-name-display');
const studentClassDisplay = document.getElementById('student-class-display');
const studentTaskList = document.getElementById('student-task-list');

teacherTab.addEventListener('click', () => setView('teacher'));
studentTab.addEventListener('click', () => setView('student'));
loginButton.addEventListener('click', login);
signupButton.addEventListener('click', registerTeacher);
studentSignupButton.addEventListener('click', registerStudent);
logoutButton.addEventListener('click', logout);
studentLogoutButton.addEventListener('click', logout);
addClassButton.addEventListener('click', addClass);
addTaskButton.addEventListener('click', addTask);
addStudentButton.addEventListener('click', addStudent);

function setView(view) {
  state.view = view;
  teacherTab.classList.toggle('active', view === 'teacher');
  studentTab.classList.toggle('active', view === 'student');
  teacherSignupSection.style.display = view === 'teacher' ? 'block' : 'none';
  studentSignupSection.style.display = view === 'student' ? 'block' : 'none';
}

function login() {
  const username = loginUsername.value.trim();
  const password = loginPassword.value.trim();
  loginMessage.textContent = '';
  if (state.view === 'teacher') {
    const teacher = teachers.find(t => t.username === username && t.password === password);
    if (!teacher) {
      loginMessage.textContent = 'Geçersiz öğretmen bilgileri.';
      return;
    }
    state.currentTeacher = teacher;
    showTeacherDashboard();
  } else {
    const student = state.students.find(s => s.username === username && s.password === password);
    if (!student) {
      loginMessage.textContent = 'Geçersiz öğrenci bilgileri.';
      return;
    }
    state.currentStudent = student;
    showStudentDashboard();
  }
  loginUsername.value = '';
  loginPassword.value = '';
}

function logout() {
  state.currentTeacher = null;
  state.currentStudent = null;
  teacherDashboard.classList.add('hidden');
  studentDashboard.classList.add('hidden');
  loginScreen.classList.remove('hidden');
}

function showTeacherDashboard() {
  loginScreen.classList.add('hidden');
  teacherDashboard.classList.remove('hidden');
  studentDashboard.classList.add('hidden');
  refreshSelections();
  renderClasses();
  renderTasks();
  renderStudents();
}

function showStudentDashboard() {
  loginScreen.classList.add('hidden');
  teacherDashboard.classList.add('hidden');
  studentDashboard.classList.remove('hidden');
  studentNameDisplay.textContent = state.currentStudent.name;
  studentClassDisplay.textContent = state.currentStudent.className;
  renderStudentTasks();
}

function registerTeacher() {
  signupMessage.textContent = '';
  const username = signupUsernameInput.value.trim();
  const password = signupPasswordInput.value.trim();
  const masterKey = signupMasterKeyInput.value.trim();
  if (!username || !password || !masterKey) {
    signupMessage.textContent = 'Lütfen tüm alanları doldurun.';
    return;
  }
  if (masterKey !== MASTER_TEACHER_CODE) {
    signupMessage.textContent = 'Geçersiz yönetici kodu.';
    return;
  }
  if (teachers.some(t => t.username === username)) {
    signupMessage.textContent = 'Bu kullanıcı adı zaten kayıtlı.';
    return;
  }
  teachers.push({ username, password });
  signupMessage.textContent = 'Öğretmen hesabı başarıyla oluşturuldu.';
  signupUsernameInput.value = '';
  signupPasswordInput.value = '';
  signupMasterKeyInput.value = '';
}

function registerStudent() {
  studentSignupMessage.textContent = '';
  const name = studentSignupNameInput.value.trim();
  const username = studentSignupUsernameInput.value.trim();
  const password = studentSignupPasswordInput.value.trim();
  const classId = studentSignupClassSelect.value;
  if (!name || !username || !password || !classId) {
    studentSignupMessage.textContent = 'Lütfen tüm alanları doldurun.';
    return;
  }
  if (state.students.some(s => s.username === username)) {
    studentSignupMessage.textContent = 'Bu kullanıcı adı zaten kayıtlı.';
    return;
  }
  const classItem = state.classes.find(c => c.id === classId);
  if (!classItem) {
    studentSignupMessage.textContent = 'Geçersiz sınıf seçimi.';
    return;
  }
  state.students.push({ id: crypto.randomUUID(), name, username, password, classId, className: classItem.name });
  studentSignupMessage.textContent = 'Öğrenci kaydı başarıyla tamamlandı.';
  studentSignupNameInput.value = '';
  studentSignupUsernameInput.value = '';
  studentSignupPasswordInput.value = '';
  studentSignupClassSelect.value = '';
  renderStudents();
}

function addClass() {
  const name = classNameInput.value.trim();
  if (!name) return;
  const exists = state.classes.some(c => c.name.toLowerCase() === name.toLowerCase());
  if (exists) return;
  const newClass = { id: crypto.randomUUID(), name };
  state.classes.push(newClass);
  classNameInput.value = '';
  refreshSelections();
  renderClasses();
}

function addTask() {
  const title = taskTitleInput.value.trim();
  const description = taskDescInput.value.trim();
  const classId = taskClassSelect.value;
  if (!title || !classId) return;
  const classItem = state.classes.find(c => c.id === classId);
  if (!classItem) return;
  state.tasks.push({ id: crypto.randomUUID(), title, description, classId, className: classItem.name });
  taskTitleInput.value = '';
  taskDescInput.value = '';
  taskClassSelect.value = '';
  renderTasks();
}

function addStudent() {
  const name = studentNameInput.value.trim();
  const classId = studentClassSelect.value;
  if (!name || !classId) return;
  const classItem = state.classes.find(c => c.id === classId);
  if (!classItem) return;
  const username = name.toLowerCase().replace(/\s+/g, '.') + '.' + Math.floor(Math.random() * 1000);
  const password = generatePassword();
  state.students.push({ id: crypto.randomUUID(), name, username, password, classId, className: classItem.name });
  studentNameInput.value = '';
  studentClassSelect.value = '';
  renderStudents();
}

function generatePassword() {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

function renderClasses() {
  classList.innerHTML = '';
  if (state.classes.length === 0) {
    classList.innerHTML = '<div class="list-item"><p>Henüz sınıf eklenmedi.</p></div>';
    return;
  }
  state.classes.forEach(cl => {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.innerHTML = `
      <strong>${cl.name}</strong>
      <p>Sınıf ID: ${cl.id.slice(0, 8)}</p>
      <button class="secondary" data-action="delete-class" data-id="${cl.id}">Sil</button>
    `;
    classList.appendChild(item);
  });
}

function renderTasks() {
  taskList.innerHTML = '';
  if (state.tasks.length === 0) {
    taskList.innerHTML = '<div class="list-item"><p>Henüz ödev eklenmedi.</p></div>';
    return;
  }
  state.tasks.forEach(task => {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.innerHTML = `
      <strong>${task.title}</strong>
      <p>${task.description || 'Açıklama yok.'}</p>
      <p class="hint">Sınıf: ${task.className}</p>
      <button class="secondary" data-action="delete-task" data-id="${task.id}">Sil</button>
    `;
    taskList.appendChild(item);
  });
}

function renderStudents() {
  studentList.innerHTML = '';
  if (state.students.length === 0) {
    studentList.innerHTML = '<div class="list-item"><p>Henüz öğrenci eklenmedi.</p></div>';
    return;
  }
  state.students.forEach(student => {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.innerHTML = `
      <strong>${student.name}</strong>
      <p>Kullanıcı: ${student.username}</p>
      <p>Şifre: ${student.password}</p>
      <p class="hint">Sınıf: ${student.className}</p>
      <button class="secondary" data-action="delete-student" data-id="${student.id}">Sil</button>
    `;
    studentList.appendChild(item);
  });
}

function renderStudentTasks() {
  studentTaskList.innerHTML = '';
  const student = state.currentStudent;
  if (!student) return;
  const tasks = state.tasks.filter(task => task.classId === student.classId);
  if (tasks.length === 0) {
    studentTaskList.innerHTML = '<div class="list-item"><p>Bu sınıfa ait ödev yok.</p></div>';
    return;
  }
  tasks.forEach(task => {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.innerHTML = `
      <strong>${task.title}</strong>
      <p>${task.description || 'Açıklama yok.'}</p>
    `;
    studentTaskList.appendChild(item);
  });
}

function refreshSelections() {
  taskClassSelect.innerHTML = '<option value="">Sınıf seçin</option>';
  studentClassSelect.innerHTML = '<option value="">Sınıf seçin</option>';
  studentSignupClassSelect.innerHTML = '<option value="">Sınıf seçin</option>';
  state.classes.forEach(c => {
    taskClassSelect.insertAdjacentHTML('beforeend', `<option value="${c.id}">${c.name}</option>`);
    studentClassSelect.insertAdjacentHTML('beforeend', `<option value="${c.id}">${c.name}</option>`);
    studentSignupClassSelect.insertAdjacentHTML('beforeend', `<option value="${c.id}">${c.name}</option>`);
  });
}

document.addEventListener('click', event => {
  const action = event.target.dataset.action;
  if (!action) return;
  const id = event.target.dataset.id;
  if (action === 'delete-class') deleteClass(id);
  if (action === 'delete-task') deleteTask(id);
  if (action === 'delete-student') deleteStudent(id);
});

function deleteClass(id) {
  state.classes = state.classes.filter(c => c.id !== id);
  state.tasks = state.tasks.filter(task => task.classId !== id);
  state.students = state.students.filter(student => student.classId !== id);
  refreshSelections();
  renderClasses();
  renderTasks();
  renderStudents();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(task => task.id !== id);
  renderTasks();
}

function deleteStudent(id) {
  state.students = state.students.filter(student => student.id !== id);
  renderStudents();
}

setView('teacher');
