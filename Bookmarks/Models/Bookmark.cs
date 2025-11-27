namespace Bookmarks.Models
{
    public class Bookmark
    {
        public int Id { get; set; }
        public string Link { get; set; } = string.Empty;
        public bool IsRead { get; set; }
    }
}