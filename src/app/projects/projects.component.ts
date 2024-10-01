import { Component, inject } from '@angular/core';
import { Project } from '../project.model';
import { ProjectService } from '../project.service';
import { CommonModule } from '@angular/common';
import { ProjectDetailComponent } from '../project-detail/project-detail.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectDetailComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projectList: Project[] = [];
  projectService: ProjectService = inject(ProjectService);

  constructor() {
    this.projectList = this.projectService.getAllProjects()
      .subscribe((data) => (this.projectList = data));
  }
}
