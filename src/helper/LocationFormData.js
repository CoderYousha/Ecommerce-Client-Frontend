export function buildLocationFormData ({
    city,
    street,
    building,
    floor
}){
    const formData = new FormData();

    formData.append('city', city);
    formData.append('street', street);
    formData.append('building', building);
    formData.append('floor', floor);

    return formData;
}