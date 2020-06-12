const content = document.getElementById('content'); 

const pretifyJSON = () => {
    const editor = document.getElementById('editor');
    const data = editor.value;
    if (data.length > 0) {
        const pretty = JSON.stringify(data, undefined, 2);
        editor.value = pretty;   
    }
}

const editor = ace.edit('editor');
editor.setTheme("ace/theme/monokai");
editor.setFontSize("16px");
editor.session.setUseWrapMode(true);
editor.session.setMode("ace/mode/json");

editor.session.on('change', (delta) => {
    content.value = editor.getValue();
});