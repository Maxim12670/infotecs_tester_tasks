import { After, AfterAll } from "@cucumber/cucumber";
import { CustomWorld } from "./world.ts";

After(async function (this: CustomWorld) {
  await this.clearDir();
});

AfterAll(async function () {
  console.log("All tests completed");
});
