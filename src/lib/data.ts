import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Acoustic Guitar',
    description: 'A beautiful handcrafted acoustic guitar with a rich, warm tone. Perfect for beginners and professionals alike.',
    price: 299.99,
    category: 'Musical Instruments',
    imageUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBw8PEBUQDRAPEA8REBUQFQ8VEBAQEBYVFRcYFxUVFhYYHSggGB0lHhUVIj0jJSkrLzEuFx8zODcwNygtLi0BCgoKDg0OGxAQGy8lHyYtLSstLSstLS8vKysrLi8tLS0vKzUtLS0tLSstLS0tLS0uNy8vKy0tLS0tLzUtLS0tLf/AABEIAKgBLAMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAAAQIDBgcEBQj/xABDEAACAgECAwUFBAcFBwUAAAABAgADEQQSBSExBhNBUXEHImGBkRQyUqEjQmJygpLBJDNjsdFDU3ODk6LhFRYX0vD/xAAZAQEAAwEBAAAAAAAAAAAAAAAAAQIDBAX/xAAoEQEAAgICAQMEAQUAAAAAAAAAAQIDESExQQQSYRMiUdGhQlKBkfD/2gAMAwEAAhEDEQA/ANthCEAhCEAhCEAhCEAhCEAhCEAhCJmAsImYmYDswzI90N0CTMMyPdF3QHwjcwzAdDMZuiboD8wzIy0aXgS7om6Ql402QJ90TdOfvId5A6N0aXkBsngdr+LajT0l9Mo2gN3luNxrGOTBfHx6gjl0gWQvGmyU/T3cS1Gj3b1S0lWRgoV3r2+IOQGY8+g+U4+zuj1luh3jU2ILVR6QWLMqglub9fez5nl9JAvveCLXaD0IODjkc8/KZ12Z0mNIxs1f2cXKVRO+AFeHOWHPkxIPTHI9fJnY2/TUM9lurqWw221CvvcK2H2m1s9S20EHxGDk5kTaI7TFZlpoMfmcunt3DMnBlkJIQhAIQhAIQzEzAWGY0mN3QJMxMxm6JugSZhmM3RpaBITGlpGXjC8CUtGl5CXjGeBMXib55vEOKUadd2ouqpXzsdUB9MnnPDu9oHCkODqd3xWjUWD6qhEJisz1C3h44PK7wvtVodUwTT6itnPSs7q7D6K4BPynsC2CYmO3Xvib5zd7DvIQ6N8QvIC8aXgTl4wvIi0bugSl40vI8wgP3RN0iuuVFLWMqKOrMwVR6kyt8U7b6SnlVv1DEZGwYr6kc3PLGQemZW1or2mKzPSzu/ieg5zIeO9p9XcXTvSKmTu2rAUKcrtsHTOCS3yns6ntTqtS1lIK0q2mZ0FeTYWCC3BY56qGXljm3wlMRQRlcY88f1P9JyZ8vujVXVhx6ndnRTxXX2IzPdeqIVUf2hyCD0wAcD06/Sc+mqtcNvdFrRfdUtzOByUAn8hmNv05ce6xB8G/8n+gE79SKQqd1u3BPfY5GTgdcnmevTA6Tnma8z+/9toienFotGS5NlgRMfd2kseXUYBPWLpNIO83W3MqY/uwoOfLBweefT/T2tF2c1l1RtqpJTGQMqhf90EjPrOJdBcTt7m7dnG3urA2fTGZT7oiJ9v8drcTuPd/LQfZdxB3qsockikqUJ8FfPu+gKn6y9gyn+z/AIJZpane4bbLivueKqudufidxOPSW8T0vTxaMcRZw5pibzpPCEJsyEQmITGFoDiY0tGM8iZ4EpeMLyFnjC8Do7yG+c26G+B074heQd5ENkCVnkZeRlvOZ52u9oipmjhpV7Ojark1S+fdjo5+P3fWFqUm86hbu0PafS6Bc6iz3yMrSvvXN6L4D4nA+MzTjntB1uoJXT40lX7JDXEfFyPd/hAI85UrbGsc2WMz2Ocs7EsxPmSYoh34/TVr3yV8sxdyzuersS7n1Y8zHARBOvh3D7tQ/d6et7H8lHQeZJ5KPicSHVxEObb/AK/Pwmx9iNRrrKQ2sKGvu1Wo8+9O1mVmsJPMnC9BjAznJOPF7P8As7CEWa5wxBz3CE7f436n0GPUy+ooAAUAADAAGAAOgAkuD1OWttRUsIQhxlhCedxDjml05C3X1q5IArzusJPIe6OY+ciZiOyI29GJKHrPaHv3Lo6DnYzCy3kDtG4+4pz90MevlylT4hxzVautu/udtrBti/o69jcjlVwCAdg58/fMxt6isdctq4bT203ivavRabk9u+z/AHdY7x/y5D5kSq8V7eah1B0qJSjFl3tiyzK46D7o5Mp556ynkZrQgD3CazjpjO9SfXc4/hnXw3R2Xhq6UZ3DBwFUtj9Vhn9XOVPP8EwnNe3ENYxVrzJdfqLLylmosssJBBLMSAy5GFU8hkbDy5e9GJXuqx+CzI9HGDy68ii/zS38J7DWsuNU61Ddu2ph7OmCC3QZwvn92WzhHA9Lpv7mpQ3+8b37P5j0+WJauG1uZJy1r0o/AOz2rZ6bRX3YqcEmzNYZQ27ko5nIZl6dBLDoewukQfpTZcx8SxQDywB/UmWmE3jDWO+WE5bT0oGs7BXBj3FtbJnlv3I4HkcAg+vL0np8C7FV0kWakrc45hAD3QPmc/e+fL4S2gRQsiMFInekzmvMa2aBJFEAslRJsyOrEnAjEWSgQJDGkxTGMYDWaRM0HaV3tN2u0fD1zqrQGIytS+9a3oo8PicCDt7rPIi8xXjXtg1NhI0VFdK+D2fpbCPQYVfzlYu7V8X1R56zUYPgjdyB/JiG0YLeeH0hkxMGfNR02ts52ai0/vXWMfzMdXw7UL0vcej2D+sH0Y/L6ShPnetdev3dbqR6ai8f5NJD9vbk+u1TDyOp1DD82kbT9H5b/qdRXUN1rpWv4nZUH1Mq/FvaJw3Tgiuw6p/BKRvX52HCfQmZCOC5O533MerEZY/Mzqr4ZWPM+sbWrhr5l3dpO2Ws4hlGxRpz/sKyTuH+I/V/TkPhPAUYnqPpwOgnHbXiHXj9scQiEeIyWzsp2H1WvxY39n0x5986ks4/w05Z/eOB6w1teKxuXB2X4G2uvFQbag953xkhR1x8eg9SJs3C+GU6WsVadAiDr+Jj5serGZ5Sg4FrqjY1n2e+lg4cIbawX27iEJBGUU8vBjyyJorcQoFYtN1XdOAVs3rtYHptPjn4RDg9Teba106YSocS9oGmRW+yo+pKkAkfo6+eeeSMkcvLxHnKtxLtlrLWTdYKKHUEisFW2klHO7O7IIfGDzwPSZWz0r5Y1xWlp2v4lRpwWvtSsAZwT72PMKOZ6iVTiXtDqCsdHU121gu981p7wJBAxkj3T5TOqyUuPfHcdzJYxbPI5RznqeRJz8BHaatt7UtzLhqsA4G8HKDP76qPQmYW9TaeuG0YIjt63GO1Ot1CKzXGtSWRqqsoMrg5yPeIIdRgn9UzyNSSClq+6zqG3dW3qdrH1JXd/FH8N073b6alZ3YK6qiljuU4GcdBtd/niWzhHYHUWIBqmXTrv3gLiy7mMMDj3RnC88nGDy5zGIvk+WszWipXuK7e8AG3K3BTyGGw2zHlzK/Iz2uEdl9Xc7Cus9yQ6d9Ye7Rh+owHVhkK3IeE0XhXZnR6baUqDugwLbP0jjmTyzyXmxPIDrPZnRT0390sbZ/wqHCOwdFQ/tLteSQSn93Vlc45D3jjJ8fHpLVptOlShKkVEHRVUKv0EkhOmtK16hha027EIRZZURQIoEkVYDVWSKkeqSVUgRqkkVY8LHAQEAjsRQIsBpkLmSNPH7T8ZTQ6W3VW81qQsFzjcx5InzYgfOBTvaj29/8ATlGm0m1tbYucnBWlD0YjxY+A+Z8AcG1OosudrLnayxzuZ2JZifiTH8Q1tupte+9i9trl3b4ny8gOgHgABPQ4Xwsth7OngId1KRjjc9m8M4Vv96zkvl5z36qlUYUACOVQOQiyGdrTIixIoGeQySeWBzMhUoi5mhdmPZ0WKvxEWAMm8UqQoHMe7Y2cg884Xy6+Ev8Aouz2ioGKdLQv7XdqzfNjkn6wibxD5/Dr5j6iT00u/wBxHb91Wb/KfRCUov3VUeigSSTpH1fhgen7Oa63lXpNQfiamrH8z4H5z1tJ7MNbZg6h6tOvlnvrP5V93/umx23KnN2C56ZOM/Aec5rrmYfo0P7z+4Pp978hI0fWt4VDhPYThuhHe2gWsnvG69l2LjxC8kHqQT8YcY9oWioB7nfqWyVGwYryADgu3qOgPWN9o+kZ9C26zcyOlndgBVIBweXMnG7PXwmZWe+DgY71O9/5tQPedPMd4cebrMMuSazqF6x7+bSl7S623iGqssvwrLViutSdgSv3+uMtlS7Z5ZyOXhPMYAV1vX1rymOWFKnepA6DO75lGkrWECu5featghyOR2c68/Ar7uP8MyRaPfehMsLFD1qASxIG+vpzJKMy+rTltaZ7lvHRMDviowtd64UdcCzDIPRXCg/uGQAZqYEYNTbuZ5hXwrcvDDBP5zLTwvsNqtRWnf40yqW5sA1hRsEDYDyIO/qf1vhLtw3srpKGNnd97cxJNlnvcycnC/dXnz5CXrgtb4Z2y1r8s10nZ3V63Y9NRIZAGts9ysFfdzkjLZCqcqDzJl04d2BpDC3V2NbYAvuoTXXuUAbsj3iSRnORzMuUSdNcFY75YWzWnrhDo9HVSuyitK1/CqhR6nHUyaEJuyEIsMQEixwWOCwGARyrJFSSqkCNUkqpHqkkCwGqseBFAjsQExFxCEAhCECNpkft94kVo0+lBIFtjXN6VAAA/OzP8M1t5h3t/wA/adL5dw/13jP9Ia4Y3eGd8H0fePk/dXmfXylnAx0nF2J4Pq9UXGmpexRjJAAUH4scAfWXO7sNrq033dxUvTL2/wD1B/8AwkS2y2+5WoksHE+yV2lXdqtTw+lfN9Sy59MpzlXt19ItFSWpaWBw9e/u8jw3MoyfQSGe4dEtfsz0ldvEU73B7tHtUHxdcAfTJPylUnXwfibaW+u+rJatw2B0I6MufiCR84J6fRka7hRliAB1JOBODh19t9S2B61Swb0ZBubY3NM55BsYz1mZjjN+k1wfV2tY1Opau0NZkMrggOlWAFAUZyP2RylmDVftOf7tWf8Aa+6n8x6j0zEZXIzY4RfJeX1c/wBAI4uxGSVrXzyGOPXoPzjFAJyqlz+NjgfInp/CMQCoKOdSFif1zkZ9XbmR6Zkerfwdzk/7NAc4+J6/PlJnH+8c/uLkf5e8ZE4PRFWtfQE59By/ORI47tMHrZGRErdSr5wzFSMHPh0PUkzF+LcNt0LOtittquWym8o3dPz6BumWAUkf4RE3IUjqcsfM8/oOg+UrPtD4ULdFc6qWdDXcwLMw21ZDEL0GEdzyHPEyvji3bbFbU6lV+BdhRYhs1DulVuHXTgAWKucpuc5w20kYA/WPj0unDeFafTKF09Spgbc9XI8ix5n6x3CdfXqaUvpIZLFBHwPip8iDkY+Em1GorrG610rX8TMqD6mXpjrXqFL3tM8pISHS6yq4E0212gdSjq+PXB5SaXUEIuIoEBIuI4LHqkCMLHhJKqSRUgRBI9UkoSPCwIwkeFjwIuICARQIsIBCEIBCEIBCEIDGkFgnQZE4gfOPHvs7625tMHGl1pdlDIa2W1eV6bTzBDEnmB1Et3sY473Nz6K44JPu58/D6iWz2i9mxqtC32dAL9O51VQUAZcEtYuB1Lgt6nExwljs1OmbbaoDqemR1wZDWfujb6iiGVvgHFOI3adO90Xc3bRue2+ruj+0oqLsfPBA9Z53abWDSNv4lcupras7NIualez/hAncmOveFgOWOfIwzhWPa7pNPqbKNXp7FNtLNp7XGdjVkEhN/RnVs+6Dkb2JxKKBPQ43xe7WW95cQABtSteVdaeCoPAf5zghtWNQJsXsy401+kWlgWahjUWyvupjdWTk5815fhmOzSvY3pn/tFuD3Z7usHwLLuJ+gZf5oRfppkZY3hFdsSKTMsSTO+P+0vu3+y6CgarW7ipCM1tKkE8lKgG04xnGAOfPlOTtb2o1HE9QeF8Gb3OY1OsBO0L0ZVYfq+BI5seQ5ZMsPZjszpuHV7KFzYQN95A7x/9F/ZHL585ERttERSN27/H7VYaDtLrfe1GrGkRv9mr92w9BSCfq+Yf/Heqf+/4rc/mNlr/AJtb/SaHHqknUH17eNR/hQNL7LtIpzbffZ8AK6wfXkT+ctvCOA6bSDGmpWskYLc2sPq5yT9Z6wSOCSVbZb27lCFkipJAkeqQzNRJMqwVZIBAAI4CAhAIQhAIQhAIQhAIQhAIQhAIQhAQxjCSGNIgc7iYh2z4H9g1jKoxptSWup/CrHnbV8idw+DfCbmwnh9quAV6/TtTZ7pzvrsAy1dg+64+pGPEEjxhaltSz7Re0XXU0LQq0sUUItzKxcKBgZGcEjz+uZV9drLb7Dbe7WWN1djk+nwHwHKPo03c6tdNxEGpksQW7ehqLYNtZ8VIyc+HTqJp/wD7J0FhpCaRzXajs+pp1jPVXtAKffbL7s/qjwlWs6qyaITNkr9mfDgcn7Qw8jbgf9oBk/ENHw/hFQup01QsLbFdgXfOCfvNlvDwhHvjwzrs/wBidZq/fatqaAM7mG13/ZrVvE/iOBzzz6TUdXqKeFaJRUgREAUITk7m6liPvHOefiZL2c4q+qpFrqBkkDHTkcZkvaHSaW3TuNcypQMM1jOKwu3mG3eEjxwpM7nl5PZri1utU2Ee7uK5GQMiVLtV2q1PEbP/AErhI2uRjValX3V1rnDItg8PAkdfujxkA4jbxBDw7s8r6bhyki/ibhtzk/eWrOCSfkeg90dbj2c7P6fh9Io0qbV6s5wbHb8TnxP5DwiIme1+Kc+f+7R9l+z1HDqBTQMnq9pA32N+I+Q8h4CewFj1WSKkuymZmdyYqSZUjlSSKsINCxwWPCx2IDAscFjsRcQGgR0IQCEIQCEIQCEIQCEIQCEIQCEIQCEIQCEIQCBhCAwiMZZMRGkQKz2r7J6fiNYW4FLUya9QnKysnrg+IPip5H1wZnQHHOBMdqtfps57ypTbSfi9P3qz5kY9TNoKxhSRpet9cM64T7aNG4H2qtkb8VZDL67WwR+cZ2q9oXAtZTssu1AZTvQpS2Q2COeeRHPzl01/Z3Rag51Gk01rfiemt2+pGZDpeyvD6Tuq0WkRvxCioN9cZkTG+FotSOdSpfCO3d7UJp+A8L1FoVcfadRiqncTlnOCQckk43idNXY7U65xdx/VHUlTuXRVE16RD8cYLH6fEmX7uh5RRXEVhE5Pxw5NNpUrUJWioijaqKoVVA8AByAnQqSUJHhJZmjVJKqxwWPAgNCx4EUCLAQCLCEAhCEAhCEAhCEAhCEAhCEAhCEAhCEAhCEAhCEAhCEAhCEAhCEAhCEBCIhEIQG7Ym2EIBththCAoWKFhCA7EXESEBYQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhA//2Q==',
    imageHint: 'acoustic guitar'
  },
  {
    id: '2',
    name: 'Wireless Headphones',
    description: 'Experience immersive sound with these noise-cancelling wireless headphones. Long-lasting battery and comfortable fit.',
    price: 199.99,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/2/600/600',
    imageHint: 'headphones'
  },
  {
    id: '3',
    name: 'Modern Bookshelf',
    description: 'A sleek and stylish bookshelf to organize your favorite reads. Made from sustainable wood.',
    price: 149.99,
    category: 'Furniture',
    imageUrl: 'https://picsum.photos/seed/3/600/600',
    imageHint: 'bookshelf'
  },
  {
    id: '4',
    name: 'Espresso Machine',
    description: 'Brew cafe-quality espresso at home with this professional-grade machine. Easy to use and clean.',
    price: 499.99,
    category: 'Home Appliances',
    imageUrl: 'https://picsum.photos/seed/4/600/600',
    imageHint: 'espresso machine'
  },
  {
    id: '5',
    name: 'Yoga Mat',
    description: 'A premium, non-slip yoga mat that provides excellent cushioning and support for your practice.',
    price: 49.99,
    category: 'Sports & Outdoors',
    imageUrl: 'https://picsum.photos/seed/5/600/600',
    imageHint: 'yoga mat'
  },
  {
    id: '6',
    name: 'Leather Backpack',
    description: 'A durable and stylish leather backpack with multiple compartments for all your essentials.',
    price: 179.99,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/6/600/600',
    imageHint: 'leather backpack'
  },
    {
    id: '7',
    name: 'Smartwatch',
    description: 'Stay connected and track your fitness goals with this feature-packed smartwatch. Syncs with your smartphone.',
    price: 249.99,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/7/600/600',
    imageHint: 'smartwatch'
  },
  {
    id: '8',
    name: 'Ceramic Mug Set',
    description: 'A set of four beautifully designed ceramic mugs, perfect for your morning coffee or tea.',
    price: 39.99,
    category: 'Kitchenware',
    imageUrl: 'https://picsum.photos/seed/8/600/600',
    imageHint: 'ceramic mugs'
  },
];
