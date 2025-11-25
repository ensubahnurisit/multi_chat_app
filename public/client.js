const socket = io();

const loginDiv = document.getElementById('login');
const chatDiv = document.getElementById('chat');
const usernameInput = document.getElementById('username');
const joinBtn = document.getElementById('joinBtn');

const onlineUsersDiv = document.getElementById('online-users');
const messagesDiv = document.getElementById('messages');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('sendBtn');

let username = '';

// Join chat
joinBtn.addEventListener('click', () => {
  username = usernameInput.value.trim();
  if (!username) return alert('Enter a name!');
  socket.emit('join', username);
  loginDiv.style.display = 'none';
  chatDiv.style.display = 'block';
});

// Send message
sendBtn.addEventListener('click', () => {
  const msg = messageInput.value.trim();
  if (!msg) return;
  socket.emit('chat-message', msg);
  messageInput.value = '';
});

// Receive chat messages
socket.on('chat-message', ({ username, msg }) => {
  const div = document.createElement('div');
  div.textContent = `${username}: ${msg}`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});

// Update online users
socket.on('online-users', (users) => {
  onlineUsersDiv.innerHTML = `<strong>Online:</strong> ${users.join(', ')}`;
});
