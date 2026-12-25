export const ROLE = {
  ADMIN: 1,
  INSTRUCTOR: 2,
  STUDENT: 3,
};
export const STATUS = {
  ACTIVE: 1,
  INACTIVE: 2,
};

export const COURSE_STATUS = {
  DRAFT: 1,
  PENDING: 2,
  APPROVED: 3,
  REJECTED: 4,
};

export const DIFFICULTY = ["Beginner", "Intermediate", "Advanced"];
export const CATEGORY = [
  "Web Development",
  "Programming",
  "Data Science",
  "Design",
  "Business",
];

export const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
export const PHONEREGEX = /^(\+91|\+91\-|0)?[789]\d{9}$/;
export const PASSWORDREGEX =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
