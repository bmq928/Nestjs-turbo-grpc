import { Metadata } from '@grpc/grpc-js'
import { Controller } from '@nestjs/common'
import { catalog as catalogGrpc } from '@repo/grpc-pb/catalog-core'
import { Observable } from 'rxjs'

@Controller()
export class AppController implements catalogGrpc.AppController {
  getHello(
    _request: catalogGrpc.GetHelloRequest,
    _metadata?: Metadata,
  ): Observable<catalogGrpc.GetHelloResponse> {
    throw new Error('Method not implemented.')
  }
}
