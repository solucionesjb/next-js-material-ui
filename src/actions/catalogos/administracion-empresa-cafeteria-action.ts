
export function SaveForm(formData: FormData) {
    formData.forEach((value, key) => {
        console.log(`${key}: ${value}`);
    });
}