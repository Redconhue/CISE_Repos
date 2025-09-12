import { ARTICLES } from './dummydata/articles';
import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/api/articles')
  getArticles(): any[] {
    return ARTICLES;
  }
  @Get('/api/articles/:id') 
  getArticleById(@Param('id') id: string): any {
    console.log('请求的文章ID：', id); 
    return ARTICLES.find(article => article._id === id);
  }
}