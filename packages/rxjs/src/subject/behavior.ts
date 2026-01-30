import { BehaviorSubject, Observable, of } from "rxjs";

// Subject can change values on the fly
const counterSubject$ = new BehaviorSubject<number>(0);

// Observerable has pre-defind values
let counterObservable$ = new Observable<number>((sub) => {
  sub.next(0);
});

const subscriberA = () => {
  counterSubject$.subscribe((v) => console.log(`Subscriber A received: ${v}`));
};
const subscriberB = () => {
  counterSubject$.subscribe((v) => console.log(`Subscriber B received: ${v}`));
};

const BehaviorSubjectResearch = () => {
  console.log(`\n\n --- Behavior Subject ---`);

  subscriberA();
  subscriberB();
  counterSubject$.next(1);
};

const observerA = () => {
  counterObservable$.subscribe((v) => console.log(`Observer A received: ${v}`));
};

const observerB = () => {
  counterObservable$.subscribe((v) => console.log(`Observer B received: ${v}`));
};

const BehaviorSubjectVsObservable = () => {
  console.log(`\n\n --- Observerable ---`);

  observerA();
  observerB();

  // This change will not invoke observerA or observerB, since both are only reacting to the original observerable
  counterObservable$ = new Observable<number>((sub) => {
    sub.next(1);
  });

  // observer A and B has to reinvoke itself to subscribe changes from counterObservable.
  observerA();
  observerB();
};

export { BehaviorSubjectResearch, BehaviorSubjectVsObservable };
