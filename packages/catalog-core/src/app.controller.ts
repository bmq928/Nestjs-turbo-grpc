import { Metadata } from '@grpc/grpc-js'
import { Controller } from '@nestjs/common'
import {
  AppServiceController,
  GetHelloRequest,
  GetHelloResponse,
} from '@repo/grpc-pb/catalog-core/app.controller.js'
import { Observable } from 'rxjs'

@Controller()
export class AppController implements AppServiceController {
  getHello(
    _request: GetHelloRequest,
    _metadata?: Metadata,
  ): Observable<GetHelloResponse> {
    throw new Error('Method not implemented.')
  }
}
