import * as fs from 'fs';
import * as yaml from 'js-yaml';
import { Profile } from '../types/profile';

export class Loader {
  static loadProfile(filePath: string): Profile {
    const content = fs.readFileSync(filePath, 'utf-8');
    const data = yaml.load(content) as Profile;
    return data;
  }

  static loadTemplate(templatePath: string): string {
    return fs.readFileSync(templatePath, 'utf-8');
  }
}
