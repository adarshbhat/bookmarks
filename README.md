
These steps are required to create the `Bookmarks` table in the SQLite database before running the API.
# Bookmarks

Save web links shared by friends and family for viewing later.

## Getting Started

This is a simple web application built with .NET that allows you to save and manage bookmarks.

### Prerequisites
- .NET 10.0 SDK

### Database Setup (EF Core)

Before running the project for the first time, you must create the database and apply migrations:

1. Install the EF Core CLI tools (if not already installed):
   ```sh
   dotnet tool install --global dotnet-ef
   ```
2. Add the initial migration (if not already present):
   ```sh
   dotnet ef migrations add InitialCreate
   ```
3. Apply the migration to create the database:
   ```sh
   dotnet ef database update
   ```

### Running the Application

1. Clone the repository
2. Navigate to the project directory
3. Run the application:
   ```bash
   dotnet run
   ```
4. Open your browser and navigate to the URL shown in the console