import { map, of } from "rxjs";
import {
  BehaviorSubjectResearch,
  BehaviorSubjectVsObservable,
} from "./subject/behavior.js";

let numbers = of(1, 2, 3);
numbers.subscribe((value) => console.log(value));

// An observable can be subscribed multiple times
let texts = of("Hello", "RxJS", "in", "Node.js");
let sub1 = texts.subscribe((value) => console.log(value));

// Use pipe() with a transformation operator (like map) to transform data
// and create a new observable.
let sub2 = texts
  .pipe(map((each) => `=== ${each.toUpperCase()} ===`))
  .subscribe({
    next: (each) => console.log(each),
  });

BehaviorSubjectResearch();
BehaviorSubjectVsObservable();
