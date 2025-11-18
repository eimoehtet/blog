class ArticlesCategories < ActiveRecord::Migration[7.2]
  def change
    create_table :article_categories do |t|
      t.belongs_to :article
      t.belongs_to :category
      t.index [:article_id, :category_id], unique: true
      t.timestamps
    end
  end
end
