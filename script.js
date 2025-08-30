document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.ticket-form');
  if (form) {
    form.addEventListener('submit', processForm);
  }
  setupAvatarHandler();
});

function processForm(e) {
  e.preventDefault();
  
  const name = document.getElementById('input-fullname').value.trim();
  const email = document.getElementById('input-email').value.trim();
  const github = document.getElementById('input-github').value.trim();
  
  if (!name || !email || !github) {
    alert('⚠️ Preencha todos os campos obrigatórios.');
    return;
  }
  
  if (!github.startsWith('@')) {
    alert('⚠️ Usuário GitHub deve começar com @');
    return;
  }
  
  localStorage.setItem('ticketName', name);
  localStorage.setItem('ticketEmail', email);
  localStorage.setItem('ticketGithub', github);
  
  const avatarInput = document.getElementById('input-avatar');
  if (avatarInput && avatarInput.files && avatarInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(ev) {
      localStorage.setItem('ticketAvatar', ev.target.result);
      window.location.href = 'ticket.html';
    };
    reader.readAsDataURL(avatarInput.files[0]);
  } else {
    localStorage.setItem('ticketAvatar', '');
    window.location.href = 'ticket.html';
  }

  // -----------------------
  // Resoluções das perguntas:
  // -----------------------
  
  // 1. Como altero para validar que a pessoa escreveu apenas o primeiro nome (sem regex);
  //    - Podemos verificar se existe algum espaço no input:
  //      if !(name.includes(' ')) { /* não é só primeiro nome */ }
  
  // 2. Como altero para validar que escreveu nome e sobrenome (considerando que utilize apenas um campo de input para isso e sem regex). 
  //    - Basta checar se há pelo menos um espaço:
  //      if (!name.includes(' ')) { /* falta sobrenome */ }
  
  // 3. Como posso alterar minha página para mover a validação de erro para que ela seja apresentada de uma forma diferente?

  
  // 4. Validação em vermelho abaixo do input:
  //    - Criar um <span class="error-message"></span> logo após o <input> e setar innerText = mensagem
  //    - CSS: .error-message { color: red; font-size: 0.9rem; margin-top: 2px; display: block; }
  
  // 5. Validação em vermelho acima do input:
  //    - Mesma lógica, mas inserir o <span> antes do input
  //    - CSS idem
  
  // 6. Validação como alert():
  //    - Já está implementado no código com alert('⚠️ Preencha todos os campos obrigatórios.');
  
  // 7. Validação como toast no canto superior direito:
  //    - Podemos usar uma lib externa como Toastify:
  //      Toastify({ text: "Mensagem de erro", duration: 3000, gravity: "top", position: "right", style: { background: "red" } }).showToast();
  
  // 8. Como altero para validar que o usuário escreveu o  "@" do GitHub?
  //    - Já existe no código: if (!github.startsWith('@')) { alert(...); return; }
  
  // 9. Como altero para validar que o usuário não escreveu o  "@" do GitHub, e o adicionarmos automaticamente?
  //    - Substituir a validação por:
  //      if (!github.startsWith('@')) github = '@' + github;
  //      document.getElementById('input-github').value = github;
  
  // 10. Garantir que, independente de ter escrito ou não, o "@" apareça apenas uma vez:
  //      github = github.replace(/^@+/, ''); // remove múltiplos '@' do início
  //      github = '@' + github;              // adiciona apenas um '@'
  //      document.getElementById('input-github').value = github;


// 11. Como posso validar que o usuário digitou uma senha com pelo menos 6 caracteres e exibir o erro como toast no canto superior da página?
//   if (senha.length < 6) {
//      alert("⚠️ Senha muito curta (mínimo 6 caracteres)");
//      return;
//    }

// Como validar que o usuário digitou apenas letras no campo de nome, sem regex?
// for (let i = 0; i < name.length; i++) {
//   if (name[i].toLowerCase() === name[i].toUpperCase() && name[i] !== ' ') {
//     alert("⚠️ O nome deve conter apenas letras");
//     return;
//   }
// }


}

function setupAvatarHandler() {
  const avatarDrop = document.getElementById('avatar-drop-zone');
  const avatarInput = document.getElementById('input-avatar');
  const removeBtn = document.getElementById('btn-remove-avatar');
  const changeBtn = document.getElementById('btn-change-avatar');
  
  if (!avatarDrop || !avatarInput) return;
  
  avatarDrop.addEventListener('click', () => avatarInput.click());
  
  avatarDrop.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      avatarInput.click();
    }
  });
  
  avatarDrop.addEventListener('dragover', (e) => {
    e.preventDefault();
    avatarDrop.classList.add('dragging');
  });
  
  avatarDrop.addEventListener('dragleave', () => {
    avatarDrop.classList.remove('dragging');
  });
  
  avatarDrop.addEventListener('drop', (e) => {
    e.preventDefault();
    avatarDrop.classList.remove('dragging');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      avatarInput.files = e.dataTransfer.files;
      previewAvatar(e.dataTransfer.files[0]);
    }
  });
  
  avatarInput.addEventListener('change', () => {
    if (avatarInput.files && avatarInput.files[0]) {
      previewAvatar(avatarInput.files[0]);
    }
  });
  
  if (removeBtn) {
    removeBtn.addEventListener('click', clearAvatar);
  }
  
  if (changeBtn) {
    changeBtn.addEventListener('click', () => avatarInput.click());
  }
}

function previewAvatar(file) {
  if (!file.type.match('image.*')) return;
  
  const avatarDrop = document.getElementById('avatar-drop-zone');
  const avatarActions = document.getElementById('avatar-action-buttons');
  
  let preview = avatarDrop.querySelector('.avatar-preview');
  if (!preview) {
    preview = document.createElement('img');
    preview.className = 'avatar-preview';
    preview.width = 64;
    preview.height = 64;
    preview.alt = 'Preview do avatar';
    preview.style.borderRadius = '50%';
    preview.style.objectFit = 'cover';
    preview.style.margin = '0.5rem auto';
    avatarDrop.insertBefore(preview, avatarActions);
  }
  
  const reader = new FileReader();
  reader.onload = function(e) {
    preview.src = e.target.result;
    avatarActions.style.display = 'flex';
    const uploadIcon = avatarDrop.querySelector('.avatar-upload-icon');
    const uploadText = avatarDrop.querySelector('span');
    if (uploadIcon) uploadIcon.style.display = 'none';
    if (uploadText) uploadText.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

function clearAvatar() {
  const avatarDrop = document.getElementById('avatar-drop-zone');
  const avatarInput = document.getElementById('input-avatar');
  const avatarActions = document.getElementById('avatar-action-buttons');
  
  const preview = avatarDrop.querySelector('.avatar-preview');
  if (preview) preview.remove();
  
  avatarInput.value = '';
  avatarActions.style.display = 'none';
  
  const uploadIcon = avatarDrop.querySelector('.avatar-upload-icon');
  const uploadText = avatarDrop.querySelector('span');
  if (uploadIcon) uploadIcon.style.display = '';
  if (uploadText) uploadText.style.display = '';
}
