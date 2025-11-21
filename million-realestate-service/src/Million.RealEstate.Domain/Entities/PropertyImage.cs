namespace Million.RealEstate.Api.Domain
{

    public class PropertyImage
    {
        public string IdPropertyImage { get; set; } = default!;


        public string IdProperty { get; set; } = default!;

        public string File { get; set; } = default!;

        public bool Enabled { get; set; } = true;
    }
}
