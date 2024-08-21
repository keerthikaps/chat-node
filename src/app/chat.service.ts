import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ChatService {
  private messagesSubject = new Subject<string>();
  messages$: Observable<string> = this.messagesSubject.asObservable();

  getMessages(): Observable<string> {
    return this.messages$;
  }

  sendMessage(message: string): void {
    this.messagesSubject.next(message);
  }
}
