import * as Handlebars from 'handlebars';
import * as playwright from 'playwright';
import { Profile } from '../types/profile';
import { Loader } from './loader';

export class Generator {
  static async generatePDF(
    profilePath: string,
    templatePath: string,
    outputPath: string
  ): Promise<void> {
    const profile = Loader.loadProfile(profilePath);
    const templateContent = Loader.loadTemplate(templatePath);

    const template = Handlebars.compile(templateContent);
    const html = template(profile);

    const browser = await playwright.chromium.launch();
    const page = await browser.newPage();
    await page.setContent(html);

    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      }
    });

    await browser.close();
    console.log(`PDF generated: ${outputPath}`);
  }
}
