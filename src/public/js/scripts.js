const content = document.getElementById('content'); 

const pretifyJSON = () => {
    const editor = document.getElementById('editor');
    const data = editor.value;
    if (data.length > 0) {
        const pretty = JSON.stringify(data, undefined, 2);
        editor.value = pretty;   
    }
}

if ($("#editor").length > 0){
    const editor = ace.edit('editor');
    editor.setTheme("ace/theme/monokai");
    editor.setFontSize("16px");
    editor.session.setUseWrapMode(true);
    editor.session.setMode("ace/mode/json");

    editor.session.on('change', (delta) => {
        content.value = editor.getValue();
    });
}
const options = { year: 'numeric', month: 'long', day: 'numeric' };
document.getElementById('timeOfReport')
.innerHTML = new Date().toLocaleDateString(undefined, options);

function CreatePDFfromHTML() {

    domtoimage.toJpeg($("#report")[0], {bgcolor: '#ffffff'}).then(function (imgData) {
        let img = new Image();
        img.src = imgData;
        let doc = new jsPDF("p", "mm", "a4");
        let docWidth = doc.internal.pageSize.getWidth()

        let ratio = docWidth / img.width

        doc.addImage(
            imgData,
            'JPG',
            3.5,
            15,
            img.width * ratio,
            img.height * ratio,
        );
        doc.save("orbimaps-report.pdf");
    });
}
