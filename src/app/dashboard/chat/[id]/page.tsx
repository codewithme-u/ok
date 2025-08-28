'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  avatar: string;
}

export default function ChatPage({ params }: { params: { id: string } }) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! I'm interested in the 'Modern Apartment'. Is it still available?", sender: 'other', avatar: 'https://picsum.photos/seed/user1/100/100' },
    { id: 2, text: "Hi there! Yes, it is. The booking from June 23rd is confirmed.", sender: 'me', avatar: 'https://picsum.photos/seed/seller1/100/100' },
    { id: 3, text: "Great! I'd like to coordinate the key handover.", sender: 'other', avatar: 'https://picsum.photos/seed/user1/100/100' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const msg: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'me',
      avatar: 'https://picsum.photos/seed/seller1/100/100',
    };
    setMessages([...messages, msg]);
    setNewMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] w-full flex-col">
      <Card className="flex flex-1 flex-col">
        <CardHeader className="flex flex-row items-center border-b">
          <div className="flex items-center space-x-4">
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/user1/100/100" alt="Liam Johnson" />
              <AvatarFallback>LJ</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium leading-none">Liam Johnson</p>
              <p className="text-sm text-muted-foreground">Booking for "Modern Apartment"</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-end gap-2 ${
                message.sender === 'me' ? 'justify-end' : ''
              }`}
            >
              {message.sender === 'other' && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={message.avatar} alt="Sender" />
                  <AvatarFallback>{message.sender.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-xs rounded-lg p-3 ${
                  message.sender === 'me'
                    ? 'rounded-br-none bg-primary text-primary-foreground'
                    : 'rounded-bl-none bg-muted'
                }`}
              >
                <p className="text-sm">{message.text}</p>
              </div>
               {message.sender === 'me' && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={message.avatar} alt="My Avatar" />
                  <AvatarFallback>ME</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </CardContent>
        <CardFooter className="border-t p-4">
          <form
            onSubmit={handleSendMessage}
            className="flex w-full items-center space-x-2"
          >
            <Input
              id="message"
              placeholder="Type your message..."
              className="flex-1"
              autoComplete="off"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <Button type="submit" size="icon">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
