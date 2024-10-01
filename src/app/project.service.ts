import {Injectable} from '@angular/core';
import { Project } from './project.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  protected projectList: Project[] = new Array<Project>();
  private _dataUrl: string = '/assets/projects.json';

  constructor(private http: HttpClient) { }

  getAllProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this._dataUrl);
  }
}
