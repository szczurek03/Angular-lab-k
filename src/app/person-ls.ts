import { Injectable } from '@angular/core';
import {Person} from "./person";

@Injectable({
  providedIn: 'root'
})
export class PersonLs {
  readonly KEY = 'stored-people-data';
  constructor() { }

  public getAll(): Person[] {
    let p: Person[] = [];
    const data = localStorage.getItem(this.KEY);
    if (data){
      p = JSON.parse(data)
    }
    return p;
  }

  public getPerson(index: number): Person {
    return this.getAll()[index];
  }

  public addPerson(person: Person): void {
    const p = this.getAll();
    p.push(person);
    localStorage.setItem(this.KEY,JSON.stringify(p));
  }

  public deletePerson(index: number): void {
    const p = this.getAll();
    p.splice(index,1);
    localStorage.setItem(this.KEY,JSON.stringify(p));
  }
}
