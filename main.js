import { courses } from "./data.js";
import { formatPrice, filterFreeCourses } from "./utils.js";

let courseList = document.getElementById("course-list");
// print all free courses in the console
courses.filter(course => course.price == 0).forEach((course) => {console.log(course.title, "is For FREE")});

// Create and add the filter button ONCE
let btn = document.createElement("button");
btn.setAttribute("id", "load-Free-courses");
btn.textContent = "Show Free Courses";
btn.style.display = "block";
btn.style.margin = "20px auto";
document.body.insertBefore(btn, courseList);

// Helper to render courses
function renderCourses(courseArr) {
  courseList.innerHTML = "";
  courseArr.forEach((course) => {
    const courseElement = document.createElement("div");
    courseElement.classList.add("course");
    courseElement.innerHTML = `<img src="${course.imgLink}" alt="" id="course-img"/>
      <h3>${course.title}</h3>
      <p>Price: ${course.price == 0 ? "FREE" : "$" + formatPrice(course)}</p>
      <button id="lm">learn more</button>
    `;
    courseList.appendChild(courseElement);
  });
}
// Initial render: show all courses
renderCourses(courses);

// Button toggle logic
let showingFree = false;
btn.addEventListener("click", () => {
  if (!showingFree) {
    renderCourses(filterFreeCourses(courses));
    btn.textContent = "Show All Courses";
    showingFree = true;
  } else {
    renderCourses(courses);
    btn.textContent = "Show Free Courses";
    showingFree = false;
  }
});
