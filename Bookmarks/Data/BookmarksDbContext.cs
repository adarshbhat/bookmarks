using Microsoft.EntityFrameworkCore;
using Bookmarks.Models;

namespace Bookmarks.Data
{
    public class BookmarksDbContext : DbContext
    {
        public BookmarksDbContext(DbContextOptions<BookmarksDbContext> options) : base(options) { }

        public DbSet<Bookmark> Bookmarks => Set<Bookmark>();
    }
}