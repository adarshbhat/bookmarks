# Bookmarks - Copilot Instructions

## Project Overview
This is a web application for saving and managing web links shared by friends and family for viewing later.


## Technology Stack
- **Backend**: C# with .NET 10.0
- **Frontend**: HTML 5, Vanilla JavaScript, Basic CSS without frameworks
- **Framework**: ASP.NET Core Minimal API
- **ORM/Database**: Entity Framework Core 10.0 (EF Core) with SQLite (dev) and Azure SQL (prod)
- **Migrations**: Database schema managed via EF Core migrations (`dotnet ef migrations add <Name>`, `dotnet ef database update`)

## Supported Browsers
Latest browsers only

## Project Structure
- `Program.cs` - Main application entry point with API endpoints
- `wwwroot/` - Static files (HTML, CSS, JavaScript)
- `appsettings.json` - Application configuration


## API
- `GET /api/bookmarks` - Returns all bookmarks
- `POST /api/bookmarks` - Adds a new bookmark. Expects a JSON body with `link` and `isRead` fields.
- `PATCH /api/bookmarks/{id}/read` - Marks a bookmark as read or unread. Expects a boolean `isRead` value (e.g., as a query parameter or in the body).
- `DELETE /api/bookmarks/{id}` - Deletes a bookmark by ID.

## Coding Guidelines
- Use C# nullable reference types (enabled in project)
- Follow minimal API patterns for endpoint definitions
- Use record types for DTOs (e.g., `Bookmark` record)
- Keep JavaScript vanilla (no frameworks)
- Target .NET 10.0 framework

## Development Notes
- The application uses implicit usings
- Static files are served from wwwroot directory
- Default files are enabled for serving index.html
