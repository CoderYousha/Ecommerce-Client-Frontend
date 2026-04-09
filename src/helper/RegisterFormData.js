export function buildRegisterFormData({
     fullName,
     email,
     phone,
     whatsappPhone,
     image,
     password,
     passwordConfirmation,
}) {
     const formData = new FormData();
     formData.append('full_name', fullName);
     formData.append('email', email);
     formData.append('phone', phone);
     formData.append('whatsapp_phone', whatsappPhone);
     formData.append('password', password);
     formData.append('password_confirmation', passwordConfirmation);

     if (image)
          formData.append('image', image);

     return formData;
}