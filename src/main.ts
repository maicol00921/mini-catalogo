import { platformBrowser} from '@angular/platform-browser';
import { AppModule } from './app/app.modulos';

platformBrowser().bootstrapModule(AppModule)
  .catch((err: any) => console.error(err));