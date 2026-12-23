import type { ImageMetadata } from 'astro';
import type { UIKey } from '../i18n/ui';

import javaIcon from '../assets/icons/java.svg';
import pythonIcon from '../assets/icons/python.svg';
import typescriptIcon from '../assets/icons/typescript.svg';
import javascriptIcon from '../assets/icons/javascript.svg';
import dartIcon from '../assets/icons/dart.svg';
import sqlIcon from '../assets/icons/sql.svg';

import springIcon from '../assets/icons/spring.svg';
import fastapiIcon from '../assets/icons/fastapi.svg';
import nodejsIcon from '../assets/icons/nodejs.svg';
import expressIcon from '../assets/icons/express.svg';
import nestjsIcon from '../assets/icons/nestjs.svg';
import odooIcon from '../assets/icons/odoo.svg';

import reactIcon from '../assets/icons/react.svg';
import nextjsIcon from '../assets/icons/nextjs.svg';
import angularIcon from '../assets/icons/angular.svg';
import flutterIcon from '../assets/icons/flutter.svg';

import postgresqlIcon from '../assets/icons/postgresql.svg';
import mongodbIcon from '../assets/icons/mongodb.svg';
import sqlserverIcon from '../assets/icons/sqlserver.svg';
import sqliteIcon from '../assets/icons/sqlite.svg';
import hibernateIcon from '../assets/icons/hibernate.svg';
import flywayIcon from '../assets/icons/flyway.svg';
import sqlalchemyIcon from '../assets/icons/sqlalchemy.svg';

import swaggerIcon from '../assets/icons/swagger.svg';

import springSecurityIcon from '../assets/icons/springsecurity.svg';
import kafkaIcon from '../assets/icons/kafka.svg';
import rabbitmqIcon from '../assets/icons/rabbitmq.svg';
import jwtIcon from '../assets/icons/jwt.svg';

import dockerIcon from '../assets/icons/docker.svg';
import githubActionsIcon from '../assets/icons/githubactions.svg';
import gitIcon from '../assets/icons/git.svg';
import githubIcon from '../assets/icons/github.svg';
import gitlabIcon from '../assets/icons/gitlab.svg';
import linuxIcon from '../assets/icons/linux.svg';

import junitIcon from '../assets/icons/junit.svg';
import jiraIcon from '../assets/icons/jira.svg';

export interface StackItem {
	name: string;
	labelKey?: UIKey;
	icon?: ImageMetadata;
	hideName?: boolean;
	iconWidth?: string;
	invertOnDark?: boolean;
}

export interface StackCategory {
	titleKey: UIKey;
	items: StackItem[];
}

export const stackCategories: StackCategory[] = [
	{
		titleKey: 'stack.category.languages',
		items: [
			{ name: 'Java', icon: javaIcon },
			{ name: 'Python', icon: pythonIcon },
			{ name: 'TypeScript', icon: typescriptIcon },
			{ name: 'JavaScript', icon: javascriptIcon },
			{ name: 'Dart', icon: dartIcon },
			{ name: 'SQL', icon: sqlIcon },
		],
	},
	{
		titleKey: 'stack.category.backend',
		items: [
			{ name: 'Spring Boot', icon: springIcon },
			{ name: 'FastAPI', icon: fastapiIcon },
			{ name: 'Node.js', icon: nodejsIcon },
			{ name: 'Express', icon: expressIcon, invertOnDark: true },
			{ name: 'NestJS', icon: nestjsIcon },
			{ name: 'Odoo', icon: odooIcon, hideName: true, iconWidth: '64px' },
		],
	},
	{
		titleKey: 'stack.category.frontend',
		items: [
			{ name: 'React', icon: reactIcon },
			{ name: 'Next.js', icon: nextjsIcon, invertOnDark: true },
			{ name: 'Angular', icon: angularIcon },
			{ name: 'Flutter', icon: flutterIcon },
		],
	},
	{
		titleKey: 'stack.category.databases',
		items: [
			{ name: 'PostgreSQL', icon: postgresqlIcon },
			{ name: 'MongoDB', icon: mongodbIcon },
			{ name: 'SQL Server', icon: sqlserverIcon },
			{ name: 'SQLite', icon: sqliteIcon },
			{ name: 'Spring Data JPA', icon: springIcon },
			{ name: 'Hibernate', icon: hibernateIcon },
			{ name: 'Flyway', icon: flywayIcon },
			{ name: 'Alembic' },
			{ name: 'SQLAlchemy', icon: sqlalchemyIcon, invertOnDark: true },
		],
	},
	{
		titleKey: 'stack.category.architecture',
		items: [
			{ name: 'Microservices', labelKey: 'stack.item.microservices' },
			{ name: 'REST APIs', labelKey: 'stack.item.rest_apis' },
			{ name: 'OpenAPI/Swagger', icon: swaggerIcon },
			{ name: 'WebSockets' },
			{ name: 'SOLID Principles', labelKey: 'stack.item.solid' },
			{ name: 'Clean Code' },
		],
	},
	{
		titleKey: 'stack.category.messaging',
		items: [
			{ name: 'Spring Security', icon: springSecurityIcon },
			{ name: 'Apache Kafka', icon: kafkaIcon, invertOnDark: true },
			{ name: 'RabbitMQ', icon: rabbitmqIcon },
			{ name: 'JWT', icon: jwtIcon, invertOnDark: true },
			{ name: 'Access Control (RBAC)', labelKey: 'stack.item.rbac' },
		],
	},
	{
		titleKey: 'stack.category.devops',
		items: [
			{ name: 'Docker', icon: dockerIcon },
			{ name: 'GitHub Actions (CI/CD)', icon: githubActionsIcon },
			{ name: 'Git', icon: gitIcon },
			{ name: 'GitHub', icon: githubIcon, invertOnDark: true },
			{ name: 'GitLab', icon: gitlabIcon },
			{ name: 'Linux', icon: linuxIcon },
		],
	},
	{
		titleKey: 'stack.category.quality',
		items: [
			{ name: 'Unit & Integration Testing', labelKey: 'stack.item.testing' },
			{ name: 'JUnit', icon: junitIcon },
			{ name: 'Scrum' },
			{ name: 'Jira', icon: jiraIcon },
			{ name: 'ArchUnit' },
		],
	},
];
