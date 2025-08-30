window.addEventListener('DOMContentLoaded', function() {
  const default_Data = {
    name: 'Mateus Jatobá de Luna Freire Lima',
    email: 'mateusjatobalima@gmail.com',
    github: '@MateusJatoba',
    avatar: './assets/images/image-avatar.jpg',
    eventDate: '24 Agosto, 2025',
    eventLocation: 'Salvador, BA',
    ticketCode: '#01701'
  };

  const ticket_Data = {
    name: localStorage.getItem('ticketName') || default_Data.name,
    email: localStorage.getItem('ticketEmail') || default_Data.email,
    github: localStorage.getItem('ticketGithub') || default_Data.github,
    avatar: localStorage.getItem('ticketAvatar') || default_Data.avatar,
    eventDate: localStorage.getItem('eventDate') || default_Data.eventDate,
    eventLocation: localStorage.getItem('eventLocation') || default_Data.eventLocation,
    ticketCode: localStorage.getItem('ticketCode') || default_Data.ticketCode
  };

  const elements = {
    name: document.getElementById('ticket-name'),
    email: document.getElementById('ticket-email'),
    userName: document.getElementById('ticket-user-name'),
    github: document.getElementById('ticket-github'),
    avatar: document.getElementById('ticket-avatar'),
    date: document.getElementById('ticket-date'),
    code: document.getElementById('ticket-code')
  };

  if (elements.name) elements.name.textContent = ticket_Data.name;
  if (elements.email) elements.email.textContent = ticket_Data.email;
  if (elements.userName) elements.userName.textContent = ticket_Data.name;
  if (elements.github) elements.github.textContent = ticket_Data.github;
  if (elements.avatar) elements.avatar.src = ticket_Data.avatar;
  if (elements.date) elements.date.textContent = `${ticket_Data.eventDate} / ${ticket_Data.eventLocation}`;
  if (elements.code) elements.code.textContent = ticket_Data.ticketCode;
});
