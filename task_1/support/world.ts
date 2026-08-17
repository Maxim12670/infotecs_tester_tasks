import { setWorldConstructor } from "@cucumber/cucumber";
import { promises as fs } from "fs";
import path from "path";

export class CustomWorld {
  testFilePath: string = "";
  testDirPath: string = "";
  currentAccess: string = "";

  async createTempFile(filename: string = "test.txt") {
    this.testDirPath = path.join(process.cwd(), `temp_${Date.now()}`);
    await fs.mkdir(this.testDirPath, { recursive: true });

    this.testFilePath = path.join(this.testDirPath, filename);

    await fs.writeFile(this.testFilePath, "content for test file", {
      mode: 0o644,
    });

    return this.testFilePath;
  }

  async clearDir() {
    try {
      await fs.rm(this.testDirPath, { recursive: true, force: true });
    } catch (err) {
      console.log("Error in method clear dir: ", err);
    }
  }

  modeToString(mode: number): string {
    return (mode & 0o777).toString(8).padStart(3, "0");
  }
}

setWorldConstructor(CustomWorld);
