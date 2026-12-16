import { CanActivate, Controller, ExecutionContext, Get, Injectable, Module, UseGuards } from '@nestjs/common';
import { SentryModule } from '@sentry/nestjs/setup';

@Injectable()
class BaseGuard implements CanActivate {
  canActivate(_context: ExecutionContext): boolean {
    return true;
  }
}

// Overrides canActivate: gets no span.
@Injectable()
class ChildGuard extends BaseGuard {
  canActivate(_context: ExecutionContext): boolean {
    return true;
  }
}

// Overrides canActivate: gets no span.
@Injectable()
class ChildWithSuperGuard extends BaseGuard {
  canActivate(context: ExecutionContext): boolean {
    super.canActivate(context);
    return true;
  }
}

// Same method, but no parent class: gets a span.
@Injectable()
class StandaloneGuard implements CanActivate {
  canActivate(_context: ExecutionContext): boolean {
    return true;
  }
}

@Controller()
class AppController {
  @UseGuards(BaseGuard)
  @Get('base')
  base() {
    return 'ok';
  }

  @UseGuards(ChildGuard)
  @Get('child')
  child() {
    return 'ok';
  }

  @UseGuards(ChildWithSuperGuard)
  @Get('super')
  superchild() {
    return 'ok';
  }
  
  @UseGuards(StandaloneGuard)
  @Get('standalone')
  standalone() {
    return 'ok';
  }
}

@Module({ imports: [SentryModule.forRoot()], controllers: [AppController] })
export class AppModule {}
