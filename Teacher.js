export class Teacher {
  #name;
  #experienceYears;
  #isProfessor;

  constructor(name, experienceYears, isProfessor) {
    this.#name = name;
    this.#experienceYears = experienceYears;
    this.#isProfessor = isProfessor;
  }

  get name() {
    return this.#name;
  }

  get experienceYears() {
    return this.#experienceYears;
  }

  get isProfessor() {
    return this.#isProfessor;
  }

  set name(value) {
    this.#name = value;
  }

  set experienceYears(value) {
    this.#experienceYears = value;
  }

  set isProfessor(value) {
    this.#isProfessor = value;
  }

  show() {
    console.log("Информация о преподавателе:");
    console.log("Имя: " + this.#name);
    console.log("Опыт работы: " + this.#experienceYears + " лет");
    console.log("Профессор: " + (this.#isProfessor ? "Да" : "Нет"));
  }

  delete() {
    this.#name = null;
    this.#experienceYears = null;
    this.#isProfessor = null;
  }

  copy() {
    return this;
  }

  static clone(instance) {
    return new Teacher(instance.name, instance.experienceYears, instance.isProfessor);
  }

  #giveGrade() {
    this.#isProfessor = true;
  }
}