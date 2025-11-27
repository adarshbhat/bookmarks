
using Microsoft.EntityFrameworkCore;
using Bookmarks.Data;
using Bookmarks.Models;

var builder = WebApplication.CreateBuilder(args);

// Add DbContext with SQLite
builder.Services.AddDbContext<BookmarksDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));


var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

// GET all bookmarks
app.MapGet("/api/bookmarks", async (BookmarksDbContext db) =>
    await db.Bookmarks.ToListAsync()
);

// POST a new bookmark
app.MapPost("/api/bookmarks", async (Bookmark bookmark, BookmarksDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(bookmark.Link) ||
        !(bookmark.Link.StartsWith("http://", StringComparison.OrdinalIgnoreCase) ||
          bookmark.Link.StartsWith("https://", StringComparison.OrdinalIgnoreCase)))
    {
        return Results.BadRequest("Link must start with http:// or https://");
    }
    db.Bookmarks.Add(bookmark);
    await db.SaveChangesAsync();
    return Results.Created($"/api/bookmarks/{bookmark.Id}", bookmark);
});

// PATCH mark bookmark as read/unread
app.MapPatch("/api/bookmarks/{id}/read", async (int id, bool isRead, BookmarksDbContext db) =>
{
    var bookmark = await db.Bookmarks.FindAsync(id);
    if (bookmark is null) return Results.NotFound();
    bookmark.IsRead = isRead;
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// DELETE a bookmark
app.MapDelete("/api/bookmarks/{id}", async (int id, BookmarksDbContext db) =>
{
    var bookmark = await db.Bookmarks.FindAsync(id);
    if (bookmark is null) return Results.NotFound();
    db.Bookmarks.Remove(bookmark);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.Run();
