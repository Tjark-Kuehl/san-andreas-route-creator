const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const test = require("node:test");
const read = file => fs.readFileSync(__dirname + "/" + file, "utf8");
const app = read("index.html").split("<script>")[1].split("</script>")[0];
const context = {module:{exports:{}}};
vm.runInNewContext([read("data.js"),read("streets.js"),app].join("\n"), context);
const {jsonText,parse,text,xyz,duplicate} = context.module.exports;
const sample = "grove road: 1821,-1752 2181,-1751 2186,-1703 2496,-1659\nline straight: 1.25,2,3 4.25,6";

test("v1 preserves sparse waypoints, resolved road nodes and straight heights",()=>{
 const routes = parse(sample);
 const saved = jsonText(routes);
 const {version,routes:[road,line]} = JSON.parse(saved);
 assert.equal(version,1);
 assert.ok(road.path.length>road.waypoints.length);
 assert.ok(road.path.every(p=>p.length===3));
 assert.equal(line.distance,5);
 assert.deepEqual(line.waypoints,[[1.25,2,3],[4.25,6]]);
 assert.equal(line.path[1].length,3);
 assert.equal(jsonText(parse(saved)),saved);
 assert.equal(text(routes),sample.replace("1.25","1").replace("4.25","4"));
 assert.equal(xyz(routes[1]).split("\n")[0],"1.25 2.00 3.00");
});
test("reject incomplete, duplicate, inconsistent and unsupported exports",()=>{
 assert.throws(()=>jsonText(parse("a road: 1,2")),/two points/);
 assert.throws(()=>jsonText(parse("a straight: 1,2 1,2")),/overlap/);
 assert.throws(()=>jsonText(parse(sample+"\n"+sample)),/unique/);
 const file=JSON.parse(jsonText(parse(sample)));
 file.routes[0].path[0][2]++;
 assert.throws(()=>parse(JSON.stringify(file)),/differs/);
 file.version=2;
 assert.throws(()=>parse(JSON.stringify(file)),/version/);
});
test("duplicate is independent and uniquely named",()=>{
 const routes=parse(sample);
 const copy=duplicate(routes[0],routes);
 copy.pts[0][0]=42;
 assert.equal(routes[0].pts[0][0],1821);
 assert.equal(duplicate(routes[0],[...routes,copy]).name,"grove_copy_2");
});
test("nearby road anchors may share a node if the route still travels",()=>{
 const routes=parse("dense road: 1821,-1752 1821.001,-1752 2181,-1751");
 const warnings=[];
 jsonText(routes);
 context.module.exports.validate(routes,undefined,warnings);
 assert.equal(warnings.length,1);
 routes[0].pts.pop();
 assert.throws(()=>jsonText(routes),/two road nodes/);
});
