import { Teacher } from './Teacher.js';

export class UniversityTeacher extends Teacher {
  #department;

  constructor(name, experienceYears, isProfessor, department) {
    super(name, experienceYears, isProfessor);
    this.#department = department;
  }

  get department() {
    return this.#department;
  }

  set department(value) {
    this.#department = value;
  }

  show() {
    console.log("Информация о университетском преподавателе:");
    console.log("Имя: " + this.name);
    console.log("Опыт работы: " + this.experienceYears + " лет");
    console.log("Профессор: " + (this.isProfessor ? "Да" : "Нет"));
    console.log("Кафедра: " + this.#department);
  }

  delete() {
    super.delete();
    this.#department = null;
  }

  copy() {
    return this;
  }

  static clone(instance) {
    return new UniversityTeacher(
      instance.name,
      instance.experienceYears,
      instance.isProfessor,
      instance.department
    );
  }
}