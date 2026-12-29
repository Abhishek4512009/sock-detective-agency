// Sock Detective Agency - est. after the Great Matching Incident.
class SockDetective {
  constructor() { this.cases = []; }
  openCase(sock, lastSeen) {
    const c = { id: this.cases.length + 1, sock, lastSeen, solved: false };
    this.cases.push(c);
    return c;
  }
  primeSuspect(c) {
    const spots = ["under the sofa", "inside the dryer", "behind the washing machine", "worn by the dog"];
    return spots[c.id % spots.length];
  }
  solve(c) {
    c.solved = true;
    c.solution = `Found ${c.sock}! It was ${this.primeSuspect(c)} all along.`;
    return c.solution;
  }
}
const agency = new SockDetective();
const c1 = agency.openCase("left striped sock", "laundry basket");
console.log(`Case #00${c1.id}: one (1) ${c1.sock}. Last seen: ${c1.lastSeen}`);
console.log(agency.solve(c1));
