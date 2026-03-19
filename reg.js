const form = document.getElementById('regForm');
const successMsg = document.getElementById('successMsg');
const emptyMsg = document.getElementById('emptyMsg');
const passwordMsg = document.getElementById('passwordMsg');
form.addEventListener('submit', function(e){
    e.preventDefault(); 

    successMsg.style.display = 'none';
    emptyMsg.style.display = 'none';
    passwordMsg.style.display = 'none';

    const requiredInputs = form.querySelectorAll('input[required]');
    let hasEmpty = false;

    requiredInputs.forEach(input => {
        if(input.type === 'file') {
            if(input.files.length === 0) hasEmpty = true;
        } else if(!input.value.trim()){
            hasEmpty = true;
        }
    });

    if(hasEmpty){
        emptyMsg.style.display = 'block';
        return;
    }
    const password = form.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = form.querySelectorAll('input[type="password"]')[1].value;

    if(password !== confirmPassword){
        passwordMsg.style.display = 'block';
        return;
    }

    successMsg.style.display = 'block';

    form.reset();

    
});