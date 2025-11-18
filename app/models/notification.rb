class Notification < ApplicationRecord
  after_create_commit do
    ActionCable.server.broadcast("notifications", {
      title: title,
      body: body,
      created_at: created_at
    })
  end
end