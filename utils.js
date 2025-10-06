export function formatPrice(course) {
    return course.price == 0 ? "FREE" : course.price;
}
export function filterFreeCourses(arr) {
    return arr.filter(course => course.price == 0);
}