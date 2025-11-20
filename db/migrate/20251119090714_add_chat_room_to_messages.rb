class AddChatRoomToMessages < ActiveRecord::Migration[7.2]
  def change
    add_reference :messages, :chat_room, null: true, foreign_key: true
  end
end
