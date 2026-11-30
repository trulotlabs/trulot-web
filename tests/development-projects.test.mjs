import { test } from "node:test";
import assert from "node:assert/strict";
import { getDevelopmentProject, getProjectForParcel, monarchHillside } from "../lib/development-projects.ts";

test("project and verified parcel resolve to the same record", () => {
  assert.equal(getDevelopmentProject("monarch-hillside"), monarchHillside);
  assert.equal(getProjectForParcel("547-090-03-00"), monarchHillside);
  assert.equal(getProjectForParcel("5470900300"), monarchHillside);
  assert.equal(getProjectForParcel("5470900500"), null);
  assert.equal(getDevelopmentProject("unknown"), null);
});

test("combined project units and site are distinct from linked parcel", () => {
  assert.equal(monarchHillside.site.apartments + monarchHillside.site.townhomes, 288);
  assert.equal(monarchHillside.addresses.length, 6);
  assert.ok(monarchHillside.site.acres > Number(monarchHillside.linkedParcel.acres));
});
