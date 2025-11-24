var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/api/bookmarks", () =>
{
    var bookmarks = new Bookmark[]
    {
        new("https://www.instagram.com/abcde"),
        new("https://www.tiktok.com/abcd")
    };
    return bookmarks;
});

app.Run();

public record Bookmark(string link);
