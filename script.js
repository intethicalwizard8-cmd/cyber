const outputElement = document.getElementById('output');
const inputElement = document.getElementById('command-input');

const files = {
    'education.txt': 'Bachelor of Science in Cybersecurity\nCertified Ethical Hacker (CEH)\nOffensive Security Certified Professional (OSCP)',
    'workexperience.txt': 'Security Analyst at CyberSec Inc.\nPenetration Tester at RedTeam Solutions\nCTF Competitor in multiple global events',
    'projects.txt': '• Network Vulnerability Scanner\n• Custom Exploit Development\n• Security Audit Automation'
};

function printOutput(text) {
    outputElement.innerHTML += `<div>${text}</div>`;
    outputElement.scrollTop = outputElement.scrollHeight;
}

function handleCommand(command) {
    const args = command.trim().split(' ');

    if (args[0] === 'help') {
        printOutput('Available commands: help, ls, cat [file], clear, exit');
    } else if (args[0] === 'ls') {
        printOutput(Object.keys(files).join('    '));
    } else if (args[0] === 'cat') {
        const filename = args[1];
        if (files[filename]) {
            printOutput(`<pre>${files[filename]}</pre>`);
        } else {
            printOutput(`cat: ${filename}: No such file`);
        }
    } else if (args[0] === 'clear') {
        outputElement.innerHTML = '';
    } else if (args[0] === 'exit') {
        printOutput('Session terminated. Thank you for visiting.');
        inputElement.disabled = true;
    } else if (args[0] === '') {
        // do nothing
    } else {
        printOutput(`${args[0]}: command not found`);
    }
}

inputElement.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        const command = inputElement.value;
        printOutput(`<span class="prompt">security@portfolio:~$</span> ${command}`);
        handleCommand(command);
        inputElement.value = '';
    }
});